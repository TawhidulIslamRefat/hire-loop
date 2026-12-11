import { ADMIN_USERS } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  Avatar,
  Badge,
  PageHeader,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

const METRICS = [
  { label: "Total Active Users", value: "12,842", note: "+12% vs last month", tone: "text-emerald-400" },
  { label: "Recruiter Growth", value: "843", note: "High demand", tone: "text-emerald-400" },
  { label: "Suspended Accounts", value: "124", note: "0.8% of total", tone: "text-muted" },
  { label: "New Signups (24h)", value: "42", note: "Steady activity", tone: "text-amber-400" },
];

export default function AdminUsersPage() {
  return (
    <>
      <PageHeader
        title="User Management"
        subtitle="Review, filter, and manage platform access for all users."
        titleClassName="text-[26px] leading-8"
      >
        <div className="relative">
          <select
            defaultValue="All Roles"
            className="h-9 appearance-none rounded-lg border border-white/15 bg-white/[0.03] pl-3 pr-8 text-[11px] text-soft focus:outline-none"
          >
            <option>All Roles</option>
            <option>Seeker</option>
            <option>Recruiter</option>
          </select>
          <Icon
            name="chevron-down"
            className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted"
          />
        </div>
        <button
          type="button"
          className="inline-flex h-9 items-center rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          Export List
        </button>
      </PageHeader>

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {METRICS.map((metric) => (
          <li
            key={metric.label}
            className="flex flex-col gap-3 rounded-xl border border-hairline bg-elevated p-5"
          >
            <p className="text-[11px] leading-4 text-muted">{metric.label}</p>
            <p className="text-[26px] font-semibold leading-8 tracking-[-0.4px] text-soft">
              {metric.value}
            </p>
            <p className={cn("text-[10px] leading-4", metric.tone)}>{metric.note}</p>
          </li>
        ))}
      </ul>

      <div className={cn(tableClasses.wrap, "mt-5")}>
        <table className={cn(tableClasses.table, "min-w-[900px]")}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>User Name</th>
              <th className={tableClasses.th}>Email Address</th>
              <th className={tableClasses.th}>Role</th>
              <th className={tableClasses.th}>Join Date</th>
              <th className={tableClasses.th}>Status</th>
              <th className={cn(tableClasses.th, "text-right")}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ADMIN_USERS.map((user) => {
              const suspended = user.status === "Suspended";

              return (
                <tr key={user.id} className={tableClasses.row}>
                  <td className={tableClasses.td}>
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <span className="text-[12px] font-medium text-soft">{user.name}</span>
                    </div>
                  </td>
                  <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{user.email}</td>
                  <td className={tableClasses.td}>
                    <span className="inline-flex h-6 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 text-[10px] text-muted">
                      <Icon
                        name={user.role === "Recruiter" ? "briefcase" : "user"}
                        className="size-3"
                      />
                      {user.role}
                    </span>
                  </td>
                  <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{user.joined}</td>
                  <td className={tableClasses.td}>
                    <Badge tone={suspended ? "red" : "green"} dot>
                      {user.status}
                    </Badge>
                  </td>
                  <td className={cn(tableClasses.td, "text-right")}>
                    <div className="flex items-center justify-end gap-3 text-[10px]">
                      <button
                        type="button"
                        className={cn(
                          "underline-offset-4 transition-colors hover:underline",
                          suspended ? "text-emerald-400" : "text-muted hover:text-soft",
                        )}
                      >
                        {user.action}
                      </button>
                      <button
                        type="button"
                        className={cn(
                          "underline-offset-4 transition-colors hover:underline",
                          suspended ? "text-red-400" : "text-red-400",
                        )}
                      >
                        {suspended ? "Delete" : "Suspend"}
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
