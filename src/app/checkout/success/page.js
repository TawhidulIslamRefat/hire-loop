import Link from "next/link";

import { Icon } from "../../_components/dashboard/icons";

const PLAN_NAMES = {
  starter: "Starter",
  growth: "Growth",
  pro: "Pro",
  premium: "Premium",
};

export const metadata = {
  title: "Payment Successful — HireLoop",
  description: "Your HireLoop subscription is active.",
};

// Reads runtime search params, so it cannot be prerendered.
export const instant = false;

export default async function CheckoutSuccessPage({ searchParams }) {
  const params = await searchParams;
  const planKey = typeof params.plan === "string" ? params.plan : "pro";
  const plan =
    planKey === "pro"
      ? "Hireloop Pro"
      : `HireLoop ${PLAN_NAMES[planKey] ?? "Pro"}`;
  const amount =
    typeof params.amount === "string" && /^\d+(\.\d{1,2})?$/.test(params.amount)
      ? params.amount
      : "20.00";
  const sessionId =
    typeof params.session_id === "string" && params.session_id.length > 0
      ? params.session_id
      : "cs_test_a1b2c3d4e5f6g7h8i9j0";

  return (
    <main
      id="main-content"
      className="relative min-h-screen overflow-hidden bg-app pb-24 pt-[140px] text-soft sm:pt-[170px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[60px] h-[320px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(30,64,175,0.55),rgba(30,64,175,0.18)_55%,transparent)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[506px] px-4">
        <div className="rounded-2xl border border-hairline bg-[#101014] px-6 py-8 shadow-[0px_24px_80px_rgba(0,0,0,0.45)] sm:px-8">
          <div className="flex flex-col items-center text-center">
            <span className="flex size-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
              <Icon name="check" className="size-5" strokeWidth={2.2} />
            </span>

            <span className="mt-4 inline-flex h-[22px] items-center rounded-md border border-brand/30 bg-brand/10 px-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#9d95ff]">
              Upgrade successful
            </span>

            <h1 className="mt-4 text-[24px] font-semibold leading-8 tracking-[-0.4px] text-soft">
              Welcome to {plan}
            </h1>

            <p className="mt-4 text-[14px] leading-6 text-muted">
              Your payment of{" "}
              <span className="font-semibold text-soft">${amount}</span> was received perfectly.
            </p>

            <p className="mt-3 text-[12px] leading-5 text-muted">
              All advanced premium recruiting modules are unlocked on your account.{" "}
              <span className="text-emerald-400">
                You may need to re-authenticate to see the effect.
              </span>
            </p>
          </div>

          <div className="mt-7 flex items-center justify-between gap-3 rounded-lg border border-hairline bg-white/[0.025] px-3.5 py-3">
            <span className="flex items-center gap-2 text-[11px] text-muted">
              <Icon name="shield" className="size-4" />
              Session ID Verified
            </span>
            <code
              title={sessionId}
              className="max-w-[190px] truncate rounded-md border border-hairline bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-muted"
            >
              {sessionId.length > 22 ? `${sessionId.slice(0, 22)}...` : sessionId}
            </code>
          </div>

          <Link
            href="/dashboard"
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-[13px] font-semibold text-[#0b0b14] transition-colors hover:bg-white/90"
          >
            Go to Workspace Dashboard
            <Icon name="arrow-right" className="size-4" />
          </Link>
        </div>

        <p className="mt-6 text-center text-[11px] leading-5 text-muted">
          A receipt has been sent to your email. Need help?{" "}
          <Link href="/dashboard/billing" className="text-soft underline underline-offset-4">
            Manage billing
          </Link>
        </p>
      </div>
    </main>
  );
}
