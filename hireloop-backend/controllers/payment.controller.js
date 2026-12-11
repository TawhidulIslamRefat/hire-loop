import Stripe from "stripe";

/**
 * Prices are defined on the server so the client can never choose its own
 * amount. Values are in US cents.
 */
const PLAN_CATALOG = {
  starter: { name: "HireLoop Starter", monthly: 0, yearly: 0 },
  growth: { name: "HireLoop Growth", monthly: 1700, yearly: 15300 },
  pro: { name: "HireLoop Pro", monthly: 2000, yearly: 18000 },
  premium: { name: "HireLoop Premium", monthly: 9900, yearly: 89100 },
};

let stripeClient = null;

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    const error = new Error("STRIPE_SECRET_KEY is not configured");
    error.statusCode = 500;
    throw error;
  }

  if (!stripeClient) {
    stripeClient = new Stripe(secretKey);
  }

  return stripeClient;
}

function getClientUrl() {
  return (process.env.CLIENT_URL || "http://localhost:3000").split(",")[0].trim();
}

function resolveLineItem(planId, billing) {
  const plan = PLAN_CATALOG[planId];

  if (!plan) {
    const error = new Error(`Unknown plan: ${planId}`);
    error.statusCode = 400;
    throw error;
  }

  const period = billing === "yearly" ? "yearly" : "monthly";
  const amount = plan[period];

  if (!amount || amount <= 0) {
    const error = new Error("This plan does not require a payment");
    error.statusCode = 400;
    throw error;
  }

  return {
    amount,
    period,
    lineItem: {
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: amount,
        recurring: undefined,
        product_data: {
          name: `${plan.name} (${period === "yearly" ? "Annual" : "Monthly"})`,
          description: "Access to all HireLoop premium features.",
        },
      },
    },
  };
}

export async function createCheckoutSession(req, res, next) {
  try {
    const {
      plan = "growth",
      billing = "monthly",
      email,
    } = req.body ?? {};

    const { amount, period, lineItem } = resolveLineItem(plan, billing);
    const stripe = getStripe();
    const clientUrl = getClientUrl();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [lineItem],
      customer_email: typeof email === "string" && email.includes("@") ? email : undefined,
      allow_promotion_codes: true,
      billing_address_collection: "auto",
      metadata: { plan, billing: period },
      success_url: `${clientUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}&plan=${encodeURIComponent(
        plan,
      )}&amount=${(amount / 100).toFixed(2)}&billing=${period}`,
      cancel_url: `${clientUrl}/checkout/cancel`,
    });

    res.status(200).json({ url: session.url, sessionId: session.id });
  } catch (error) {
    next(error);
  }
}

export async function handleWebhook(req, res, next) {
  try {
    const signature = req.headers["stripe-signature"];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!signature) {
      return res.status(400).json({ error: "Missing Stripe signature" });
    }

    if (!webhookSecret) {
      const error = new Error("STRIPE_WEBHOOK_SECRET is not configured");
      error.statusCode = 500;
      throw error;
    }

    const stripe = getStripe();
    let event;

    try {
      event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
    } catch (verificationError) {
      return res
        .status(400)
        .json({ error: `Webhook signature verification failed: ${verificationError.message}` });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;

        // The payment is confirmed. In a full product this is where you would
        // persist the subscription / unlock premium access for the customer.
        console.log("[stripe] checkout.session.completed", {
          sessionId: session.id,
          customerEmail: session.customer_details?.email ?? session.customer_email,
          amountTotal: session.amount_total,
          currency: session.currency,
          plan: session.metadata?.plan,
          billing: session.metadata?.billing,
        });
        break;
      }
      default:
        console.log(`[stripe] Unhandled event type: ${event.type}`);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    next(error);
  }
}
