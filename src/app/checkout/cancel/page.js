import Link from "next/link";

import { Icon } from "../../_components/dashboard/icons";

export const metadata = {
  title: "Checkout Cancelled — HireLoop",
  description: "Your HireLoop checkout was cancelled.",
};

export default function CheckoutCancelPage() {
  return (
    <main
      id="main-content"
      className="relative min-h-screen overflow-hidden bg-app pb-24 pt-[140px] text-soft sm:pt-[170px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[60px] h-[320px] w-[680px] max-w-full -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(120,53,15,0.45),rgba(120,53,15,0.15)_55%,transparent)] blur-2xl"
      />

      <div className="relative mx-auto w-full max-w-[506px] px-4">
        <div className="rounded-2xl border border-hairline bg-[#101014] px-6 py-8 text-center shadow-[0px_24px_80px_rgba(0,0,0,0.45)] sm:px-8">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-400">
            <Icon name="alert-circle" className="size-5" />
          </span>

          <span className="mt-4 inline-flex h-[22px] items-center rounded-md border border-amber-400/25 bg-amber-400/10 px-2 text-[9px] font-semibold uppercase tracking-[0.12em] text-amber-400">
            Payment cancelled
          </span>

          <h1 className="mt-4 text-[24px] font-semibold leading-8 tracking-[-0.4px] text-soft">
            No payment was taken
          </h1>

          <p className="mt-4 text-[14px] leading-6 text-muted">
            Your checkout was cancelled before the payment was completed. Your card has not been
            charged and your current plan is unchanged.
          </p>

          <div className="mt-7 flex flex-col gap-3">
            <Link
              href="/checkout"
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-white px-4 text-[13px] font-semibold text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              Try checkout again
              <Icon name="arrow-right" className="size-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[13px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
            >
              Back to HireLoop
            </Link>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] leading-5 text-muted">
          Having trouble?{" "}
          <Link href="/#pricing" className="text-soft underline underline-offset-4">
            Compare plans
          </Link>
        </p>
      </div>
    </main>
  );
}
