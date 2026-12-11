import Link from "next/link";

import { ADMIN_TRANSACTIONS } from "../_components/dashboard/data";
import { Icon } from "../_components/dashboard/icons";
import {
  Avatar,
  Badge,
  PageHeader,
  Panel,
  PlanBadge,
  StatCard,
  cn,
  tableClasses,
} from "../_components/dashboard/ui";

const STATS = [
  { label: "Total Users", value: "124,892", icon: "users", delta: "↑ 12%", tone: "positive" },
  {
    label: "Total Recruiters",
    value: "12,405",
    icon: "briefcase",
    delta: "↑ 8%",
    tone: "positive",
  },
  {
    label: "Total Companies",
    value: "4,281",
    icon: "building",
    delta: "− 0%",
    tone: "neutral",
  },
  { label: "Jobs Posted", value: "8,920", icon: "file", delta: "↑ 24%", tone: "positive" },
  {
    label: "Platform Revenue",
    value: "$245,800",
    icon: "card",
    delta: "↑ 18.5%",
    tone: "positive",
  },
];

export default function AdminDashboardPage() {
  return (
    <>
      <PageHeader
        title="Dashboard Overview"
        subtitle="Real-time platform performance and growth metrics."
        titleClassName="text-[26px] leading-8"
      >
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-3 text-[11px] text-soft transition-colors hover:bg-white/[0.07]"
        >
          <Icon name="calendar" className="size-3.5 text-muted" />
          Last 30 Days
        </button>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          Export Report
        </button>
      </PageHeader>

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {STATS.map((stat) => (
          <li key={stat.label}>
            <StatCard
              layout="icon-top"
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              delta={stat.delta}
              deltaTone={stat.tone}
              className="h-full gap-4"
            />
          </li>
        ))}
      </ul>

      <Panel className="mt-6 p-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-[18px] font-semibold leading-7 tracking-[-0.3px] text-soft">
            Recent Subscription Transactions
          </h2>
          <Link
            href="/admin/payments"
            className="text-[11px] text-muted transition-colors hover:text-soft"
          >
            View All Activity
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className={cn(tableClasses.table, "min-w-[880px]")}>
            <thead>
              <tr className="border-b border-hairline">
                <th className={cn(tableClasses.th, "pl-2")}>User / Recruiter</th>
                <th className={tableClasses.th}>Plan Type</th>
                <th className={tableClasses.th}>Transaction ID</th>
                <th className={tableClasses.th}>Amount</th>
                <th className={tableClasses.th}>Date</th>
                <th className={tableClasses.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_TRANSACTIONS.map((transaction) => (
                <tr key={transaction.id} className={tableClasses.row}>
                  <td className={cn(tableClasses.td, "pl-2")}>
                    <div className="flex items-center gap-3">
                      <Avatar name={transaction.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-[12px] text-soft">{transaction.name}</p>
                        <p className="truncate text-[10px] text-muted">{transaction.company}</p>
                      </div>
                    </div>
                  </td>
                  <td className={tableClasses.td}>
                    <PlanBadge>{transaction.plan}</PlanBadge>
                  </td>
                  <td className={cn(tableClasses.td, "font-mono text-[11px] text-muted")}>
                    {transaction.transaction}
                  </td>
                  <td className={cn(tableClasses.td, "text-[12px] text-soft")}>
                    {transaction.amount}
                  </td>
                  <td className={cn(tableClasses.td, "text-[11px] text-muted")}>
                    {transaction.date}
                  </td>
                  <td className={tableClasses.td}>
                    <Badge tone={transaction.tone} dot>
                      {transaction.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
