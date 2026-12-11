"use client";

import { useState } from "react";

import { Icon } from "./dashboard/icons";

export default function CheckoutButton({ plan, billing, className = "" }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4242";

  async function handleCheckout() {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${apiUrl}/api/payment/create-checkout-session`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan, billing, email: email.trim() || undefined }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Unable to start checkout. Please try again.");
      }

      window.location.assign(data.url);
    } catch (checkoutError) {
      setError(checkoutError.message);
      setLoading(false);
    }
  }

  return (
    <>
      <div className="flex flex-col gap-2">
        <label htmlFor="checkout-email" className="text-[12px] font-medium text-soft">
          Email
        </label>
        <input
          id="checkout-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="email@example.com"
          className="h-11 w-full rounded-lg border border-hairline bg-elevated-2 px-3.5 text-[13px] text-soft placeholder:text-muted focus:border-white/20 focus:outline-none"
        />
      </div>

      <button
        type="button"
        onClick={handleCheckout}
        disabled={loading}
        className={`mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand text-[14px] font-semibold text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#746cff] disabled:cursor-not-allowed disabled:opacity-70 ${className}`}
      >
        {loading ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Redirecting to Stripe...
          </>
        ) : (
          <>
            Continue to secure checkout
            <Icon name="arrow-right" className="size-4" />
          </>
        )}
      </button>

      {error ? (
        <p role="alert" className="mt-3 rounded-lg border border-red-400/20 bg-red-400/10 px-3 py-2 text-[12px] leading-5 text-red-300">
          {error}
        </p>
      ) : null}

      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted">
        <Icon name="lock" className="size-3.5" />
        Payments are processed securely by Stripe.
      </p>
    </>
  );
}
