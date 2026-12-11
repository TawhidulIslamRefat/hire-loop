import { RECENT_APPLICATIONS } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  Avatar,
  Badge,
  PageHeader,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

const STATS = [
  { label: "Total Applications", value: "1,284" },
  { label: "In Review", value: "48" },
  { label: "Interviewing", value: "12" },
  { label: "Hired", value: "6", accent: true },
];

export default function RecruiterApplicationsPage() {
  return (
    <>
      <PageHeader
        title="Applications"
        subtitle="Review and manage candidates across all your open roles."
        titleClassName="text-[28px] leading-9"
      >
        <div className="relative">
          <select
            defaultValue="All Jobs"
            className="h-9 appearance-none rounded-lg border border-hairline bg-elevated pl-3 pr-8 text-[11px] text-soft focus:outline-none"
          >
            <option>All Jobs</option>
            <option>Senior Product Designer</option>
            <option>DevOps Specialist</option>
          </select>
          <Icon
            name="chevron-down"
            className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted"
          />
        </div>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          <Icon name="download" className="size-3.5" />
          Export CSV
        </button>
      </PageHeader>

      <ul className="mt-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label} className="rounded-xl border border-hairline bg-elevated px-5 py-4">
            <p className="text-[11px] leading-4 text-muted">{stat.label}</p>
            <p
              className={cn(
                "mt-2 text-[26px] font-semibold leading-8 tracking-[-0.4px]",
                stat.accent ? "text-emerald-400" : "text-soft",
              )}
            >
              {stat.value}
            </p>
          </li>
        ))}
      </ul>

      <div className={cn(tableClasses.wrap, "mt-5")}>
        <table className={cn(tableClasses.table, "min-w-[860px]")}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>Candidate</th>
              <th className={tableClasses.th}>Role</th>
              <th className={tableClasses.th}>Date Applied</th>
              <th className={tableClasses.th}>Experience</th>
              <th className={tableClasses.th}>Status</th>
              <th className={cn(tableClasses.th, "text-right")}>Action</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_APPLICATIONS.map((application) => (
              <tr key={application.id} className={tableClasses.row}>
                <td className={tableClasses.td}>
                  <div className="flex items-center gap-3">
                    <Avatar name={application.name} size="sm" />
                    <span className="text-[12px] font-medium text-soft">{application.name}</span>
                  </div>
                </td>
                <td className={cn(tableClasses.td, "text-[12px] text-muted")}>{application.role}</td>
                <td className={cn(tableClasses.td, "text-[12px] text-muted")}>{application.date}</td>
                <td className={cn(tableClasses.td, "text-[12px] text-muted")}>
                  {application.experience}
                </td>
                <td className={tableClasses.td}>
                  <Badge tone={application.tone}>{application.status}</Badge>
                </td>
                <td className={cn(tableClasses.td, "text-right")}>
                  <button
                    type="button"
                    className="text-[11px] text-muted underline-offset-4 transition-colors hover:text-soft hover:underline"
                  >
                    View profile
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between border-t border-hairline px-5 py-3.5">
          <p className="text-[11px] text-muted">Showing 1-4 of 1,284 applications</p>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label="Previous page"
              className="inline-flex size-7 items-center justify-center rounded-md text-muted hover:bg-white/5 hover:text-soft"
            >
              <Icon name="chevron-left" className="size-3.5" />
            </button>
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-white text-[11px] font-medium text-[#0b0b14]">
              1
            </span>
            <button
              type="button"
              aria-label="Next page"
              className="inline-flex size-7 items-center justify-center rounded-md text-muted hover:bg-white/5 hover:text-soft"
            >
              <Icon name="chevron-right" className="size-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
