import Link from "next/link";
import { redirect } from "next/navigation";

import CheckoutButton from "../_components/checkout-button";
import { Icon } from "../_components/dashboard/icons";

const PLANS = {
  starter: { name: "Starter", monthly: 0, yearly: 0, tagline: "Essentials to get moving" },
  growth: { name: "Growth", monthly: 17, yearly: 13, tagline: "Everything you need to land the role" },
  pro: { name: "Pro", monthly: 20, yearly: 15, tagline: "Advanced tools for a faster search" },
  premium: { name: "Premium", monthly: 99, yearly: 74, tagline: "The full HireLoop experience" },
};

export const metadata = {
  title: "Checkout — HireLoop",
  description: "Complete your HireLoop subscription securely with Stripe.",
};

// Reads runtime search params, so it cannot be prerendered.
export const instant = false;

export default async function CheckoutPage({ searchParams }) {
  const params = await searchParams;
  const planId = typeof params.plan === "string" && PLANS[params.plan] ? params.plan : "growth";
  const billing = params.billing === "yearly" ? "yearly" : "monthly";
  const plan = PLANS[planId];

  if (plan.monthly === 0) {
    redirect("/dashboard");
  }

  const price = plan[billing];

  return (
    <main id="main-content" className="min-h-screen bg-app pb-24 pt-[110px] text-soft lg:pt-[140px]">
      <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-6">
        <Link
          href="/#pricing"
          className="inline-flex items-center gap-2 text-[12px] text-muted transition-colors hover:text-soft"
        >
          <Icon name="arrow-left" className="size-4" />
          Back to plans
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_420px]">
          <section className="flex flex-col gap-6 rounded-xl border border-hairline bg-elevated p-6 sm:p-8">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                Order summary
              </p>
              <h1 className="mt-2 text-[28px] font-semibold leading-9 tracking-[-0.6px] text-soft">
                HireLoop {plan.name} Plan
              </h1>
              <p className="mt-1 text-[13px] text-muted">{plan.tagline}</p>
            </div>

            <div className="flex items-end justify-between rounded-lg border border-hairline bg-white/[0.02] p-4">
              <div>
                <p className="text-[12px] text-muted">
                  Billed {billing === "yearly" ? "annually" : "monthly"}
                </p>
                <p className="mt-1 text-[22px] font-semibold text-soft">
                  ${price}
                  <span className="ml-1 text-[12px] font-normal text-muted">/ month</span>
                </p>
              </div>
              <span className="rounded-md border border-brand/25 bg-brand/10 px-2 py-1 text-[10px] font-medium text-[#b9b3ff]">
                {billing === "yearly" ? "25% OFF" : "MONTHLY"}
              </span>
            </div>

            <ul className="flex flex-col gap-3 text-[13px] text-muted">
              {[
                "Unlimited 1-click applications",
                "Verified salary bands and company insights",
                "Priority candidate badge",
                "Direct messaging with recruiters",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
                    <Icon name="check" className="size-3" strokeWidth={2.2} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border border-hairline bg-elevated p-6 sm:p-7">
            <h2 className="text-[18px] font-semibold leading-6 text-soft">Payment details</h2>
            <p className="mt-1 text-[12px] leading-5 text-muted">
              You will be redirected to Stripe to complete your payment.
            </p>

            <div className="mt-6 flex items-baseline justify-between border-b border-hairline pb-4">
              <span className="text-[12px] text-muted">Total due today</span>
              <span className="text-[24px] font-semibold text-soft">
                ${billing === "yearly" ? price * 12 : price}.00
              </span>
            </div>

            <div className="mt-5">
              <CheckoutButton plan={planId} billing={billing} />
            </div>

            <div className="mt-6 flex items-start gap-2 rounded-lg border border-hairline bg-white/[0.02] p-3 text-[11px] leading-5 text-muted">
              <Icon name="shield" className="mt-0.5 size-4 shrink-0 text-emerald-400" />
              Your card details never touch HireLoop servers. Payments are handled securely by
              Stripe.
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
