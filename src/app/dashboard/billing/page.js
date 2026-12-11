import Link from "next/link";

import { BILLING_HISTORY } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  Badge,
  PageHeader,
  Panel,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

const PLAN_FEATURES = [
  "Unlimited Applications",
  "Premium Job Insights",
  "Priority Candidate Badge",
  "Direct Recruiter Messaging",
];

function CreditCard() {
  return (
    <div className="relative aspect-[1.62/1] w-full overflow-hidden rounded-lg border border-white/10 bg-[#120a16] p-4">
      <div className="absolute -right-14 -top-20 size-64 rounded-full bg-[#c026d3]/35 blur-3xl" />
      <div className="absolute -bottom-24 right-2 size-60 rounded-full bg-[#7c3aed]/40 blur-3xl" />
      <div className="absolute -left-16 top-1/2 size-44 rounded-full bg-[#4c1d95]/40 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(118deg,transparent_38%,rgba(255,255,255,0.14)_48%,transparent_58%)]" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between">
          <span className="h-7 w-9 rounded-[5px] border border-amber-200/30 bg-gradient-to-br from-amber-200 to-amber-500/70" />
          <span className="text-[13px] font-semibold italic tracking-wide text-white/90">VISA</span>
        </div>

        <div>
          <p className="font-mono text-[13px] tracking-[0.18em] text-white/90">
            •••• •••• •••• 4242
          </p>
          <div className="mt-3 flex items-end justify-between">
            <div>
              <p className="text-[7px] uppercase tracking-[0.16em] text-white/50">Card Holder</p>
              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-white/90">
                ALEXANDER SEEKER
              </p>
            </div>
            <div className="text-right">
              <p className="text-[7px] uppercase tracking-[0.16em] text-white/50">Expires</p>
              <p className="mt-0.5 text-[10px] font-medium tracking-wide text-white/90">12/25</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BillingPage() {
  return (
    <>
      <PageHeader
        title="Subscription & Billing"
        subtitle="Manage your professional tier features, recurring payments, and billing history."
        titleClassName="text-[30px] leading-9"
      />

      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-[1.55fr_1fr]">
        <Panel className="p-5">
          <span className="inline-flex h-6 items-center rounded-md border border-white/10 bg-white/[0.05] px-2 text-[9px] font-medium uppercase tracking-[0.1em] text-soft">
            Current plan
          </span>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
            <h2 className="text-[22px] font-semibold leading-7 tracking-[-0.3px] text-soft">
              Professional Tier
            </h2>
            <div className="text-right">
              <p className="text-[20px] font-semibold leading-6 text-soft">
                $29 <span className="text-[11px] font-normal text-muted">/mo</span>
              </p>
              <p className="mt-0.5 text-[10px] text-muted">Next billing date: Oct 24, 2023</p>
            </div>
          </div>

          <p className="mt-2 text-[12px] leading-5 text-muted">
            Unlock global job insights and unlimited applications.
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {PLAN_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-2.5 text-[12px] text-soft">
                <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-400 text-[#0b0b14]">
                  <Icon name="check" className="size-2.5" strokeWidth={2.6} />
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Link
              href="/checkout?plan=premium"
              className="inline-flex h-8 items-center justify-center rounded-md bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              Upgrade Plan
            </Link>
            <button
              type="button"
              className="inline-flex h-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
            >
              Manage Plan
            </button>
          </div>
        </Panel>

        <Panel className="p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-[20px] font-semibold leading-6 text-soft">Payment Method</h2>
            <span className="text-[8px] font-medium uppercase tracking-[0.12em] text-muted">
              Secure by Stripe
            </span>
          </div>

          <div className="mt-4">
            <CreditCard />
          </div>

          <button
            type="button"
            className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-2 text-[11px] text-muted transition-colors hover:bg-white/5 hover:text-soft"
          >
            <Icon name="plus" className="size-3.5" />
            Add New Payment Method
          </button>
        </Panel>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <h2 className="text-[20px] font-semibold leading-6 text-soft">Billing History</h2>
        <button
          type="button"
          className="inline-flex h-8 items-center gap-2 rounded-md px-3 text-[11px] text-muted transition-colors hover:bg-white/5 hover:text-soft"
        >
          <Icon name="download" className="size-3.5" />
          Export PDF
        </button>
      </div>

      <div className={cn(tableClasses.wrap, "mt-3")}>
        <table className={tableClasses.table}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>Date</th>
              <th className={tableClasses.th}>Plan</th>
              <th className={tableClasses.th}>Amount</th>
              <th className={tableClasses.th}>Transaction ID</th>
              <th className={cn(tableClasses.th, "text-right")}>Status</th>
            </tr>
          </thead>
          <tbody>
            {BILLING_HISTORY.map((row) => (
              <tr key={row.id} className={tableClasses.row}>
                <td className={tableClasses.td}>
                  <span className="text-[12px] text-muted">{row.date}</span>
                </td>
                <td className={tableClasses.td}>
                  <span className="text-[12px] text-soft">{row.plan}</span>
                </td>
                <td className={tableClasses.td}>
                  <span className="text-[12px] text-soft">{row.amount}</span>
                </td>
                <td className={tableClasses.td}>
                  <span className="text-[12px] text-muted">{row.id}</span>
                </td>
                <td className={cn(tableClasses.td, "text-right")}>
                  <Badge tone="green" dot>
                    {row.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Panel className="mt-5 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-[18px] font-semibold leading-6 text-soft">
            Need help with your invoice?
          </h2>
          <p className="mt-1 max-w-[520px] text-[12px] leading-5 text-muted">
            Our support team is available 24/7 to help you resolve any payment issues or clarify
            billing details.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className="inline-flex h-8 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-3.5 text-[11px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
          >
            Contact Support
          </button>
          <button
            type="button"
            className="inline-flex h-8 items-center justify-center rounded-md px-2.5 text-[11px] text-muted transition-colors hover:bg-white/5 hover:text-soft"
          >
            Read Refund Policy
          </button>
        </div>
      </Panel>

      <div className="mt-7 flex flex-col gap-2 border-t border-hairline pt-4 text-[10px] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2023 HireLoop Inc. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link href="/companies" className="transition-colors hover:text-soft">
            Terms of Service
          </Link>
          <Link href="/companies" className="transition-colors hover:text-soft">
            Privacy Policy
          </Link>
        </div>
      </div>
    </>
  );
}
