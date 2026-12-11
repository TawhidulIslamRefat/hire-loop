import { ADMIN_PAYMENTS } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  Avatar,
  Badge,
  PageHeader,
  Panel,
  PlanBadge,
  StatCard,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

const STATS = [
  { label: "Total Revenue", value: "$1,284,500", icon: "card", delta: "+12.4%", tone: "positive" },
  { label: "Monthly Revenue", value: "$94,210", icon: "file", delta: "+8.1%", tone: "positive" },
  { label: "Active Pro Users", value: "12,408", icon: "user", delta: "+2.3%", tone: "warning" },
  {
    label: "Active Enterprise Users",
    value: "842",
    icon: "building",
    delta: "+15.7%",
    tone: "positive",
  },
];

export default function AdminPaymentsPage() {
  return (
    <>
      <PageHeader
        title="Payments & Subscriptions"
        subtitle="Comprehensive overview of platform revenue and active subscriptions."
        titleClassName="text-[26px] leading-8"
      />

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[18px] font-semibold leading-7 tracking-[-0.3px] text-soft">
            Recent Transactions
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-3 text-[10px] text-soft transition-colors hover:bg-white/[0.07]"
            >
              <Icon name="filter" className="size-3" />
              Filter
            </button>
            <button
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-white px-3 text-[10px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              <Icon name="download" className="size-3" />
              Export CSV
            </button>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className={cn(tableClasses.table, "min-w-[940px]")}>
            <thead>
              <tr className="border-b border-hairline">
                <th className={cn(tableClasses.th, "pl-2")}>User Email</th>
                <th className={tableClasses.th}>Plan</th>
                <th className={tableClasses.th}>Amount</th>
                <th className={tableClasses.th}>Date</th>
                <th className={tableClasses.th}>Transaction ID</th>
                <th className={cn(tableClasses.th, "text-right")}>Status</th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_PAYMENTS.map((payment) => (
                <tr key={payment.id} className={tableClasses.row}>
                  <td className={cn(tableClasses.td, "pl-2")}>
                    <div className="flex items-center gap-3">
                      <Avatar name={payment.name} size="sm" />
                      <span className="text-[11px] text-soft">{payment.name}</span>
                    </div>
                  </td>
                  <td className={tableClasses.td}>
                    <PlanBadge>{payment.plan}</PlanBadge>
                  </td>
                  <td className={cn(tableClasses.td, "text-[11px] text-soft")}>{payment.amount}</td>
                  <td className={tableClasses.td}>
                    <p className="text-[11px] text-soft">{payment.date}</p>
                    <p className="mt-0.5 text-[10px] text-muted">• {payment.relative}</p>
                  </td>
                  <td className={cn(tableClasses.td, "font-mono text-[10px] text-muted")}>
                    {payment.transaction}
                  </td>
                  <td className={cn(tableClasses.td, "text-right")}>
                    <Badge tone={payment.tone} dot>
                      {payment.status}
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
