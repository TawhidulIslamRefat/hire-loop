import { Icon } from "../../_components/dashboard/icons";
import {
  Badge,
  IconButton,
  PageHeader,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

const ROWS = [
  {
    id: "hl-90210",
    title: "Senior Product Designer",
    company: "Nexus Lab",
    category: "Design",
    type: "Full-time",
    date: "Oct 24, 2023",
    status: "Active",
  },
  {
    id: "hl-88231",
    title: "Full-stack Engineer",
    company: "Quantum",
    category: "Engineering",
    type: "Contract",
    date: "Oct 22, 2023",
    status: "Active",
  },
  {
    id: "hl-11022",
    title: "Marketing Director",
    company: "Vanguard",
    category: "Marketing",
    type: "Full-time",
    date: "Oct 15, 2023",
    status: "Closed",
  },
  {
    id: "hl-88032",
    title: "Backend Architect",
    company: "CloudScale",
    category: "Engineering",
    type: "Remote",
    date: "Oct 20, 2023",
    status: "Active",
  },
  {
    id: "hl-44112",
    title: "UX Research Lead",
    company: "Humanize",
    category: "Design",
    type: "Hybrid",
    date: "Oct 19, 2023",
    status: "Active",
  },
];

const INSIGHTS = [
  { icon: "chart", label: "Engagement Rate", value: "82.4%", note: "+5.2% from last month", tone: "text-emerald-400" },
  { icon: "clock", label: "Avg. Time to Fill", value: "14 Days", note: "Stable performance", tone: "text-muted" },
  { icon: "mail", label: "Total Applications", value: "12,840", note: "−2.1% across tech sectors", tone: "text-amber-400" },
];

export default function AdminJobsPage() {
  return (
    <>
      <PageHeader
        title="Manage Jobs"
        subtitle="Oversee all active listings and historical job posts across the platform."
        titleClassName="text-[26px] leading-8"
      >
        <button
          type="button"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          <Icon name="plus" className="size-3.5" />
          Create Job
        </button>
      </PageHeader>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="admin-jobs-status" className="text-[10px] text-muted">
              Status
            </label>
            <div className="relative">
              <select
                id="admin-jobs-status"
                defaultValue="All Statuses"
                className="h-9 w-[170px] appearance-none rounded-lg border border-hairline bg-elevated pl-3 pr-8 text-[11px] text-soft focus:outline-none"
              >
                <option>All Statuses</option>
                <option>Active</option>
                <option>Closed</option>
              </select>
              <Icon name="chevron-down" className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="admin-jobs-category" className="text-[10px] text-muted">
              Category
            </label>
            <div className="relative">
              <select
                id="admin-jobs-category"
                defaultValue="All Categories"
                className="h-9 w-[190px] appearance-none rounded-lg border border-hairline bg-elevated pl-3 pr-8 text-[11px] text-soft focus:outline-none"
              >
                <option>All Categories</option>
                <option>Design</option>
                <option>Engineering</option>
                <option>Marketing</option>
              </select>
              <Icon name="chevron-down" className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted" />
            </div>
          </div>
        </div>

        <div className="inline-flex h-8 items-center gap-1 rounded-lg border border-hairline bg-elevated p-1">
          <button
            type="button"
            className="inline-flex h-6 items-center rounded-md bg-white/[0.08] px-2.5 text-[10px] text-soft"
          >
            Active (128)
          </button>
          <button
            type="button"
            className="inline-flex h-6 items-center rounded-md px-2.5 text-[10px] text-muted transition-colors hover:text-soft"
          >
            Closed (45)
          </button>
        </div>
      </div>

      <div className={cn(tableClasses.wrap, "mt-4")}>
        <table className={cn(tableClasses.table, "min-w-[940px]")}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>Title</th>
              <th className={tableClasses.th}>Company</th>
              <th className={tableClasses.th}>Category</th>
              <th className={tableClasses.th}>Type</th>
              <th className={tableClasses.th}>Date Posted</th>
              <th className={tableClasses.th}>Status</th>
              <th className={cn(tableClasses.th, "text-right")}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.id} className={tableClasses.row}>
                <td className={tableClasses.td}>
                  <p className="text-[12px] font-medium text-soft">{row.title}</p>
                  <p className="mt-0.5 text-[10px] text-muted">Ref: {row.id.toUpperCase()}</p>
                </td>
                <td className={tableClasses.td}>
                  <div className="flex items-center gap-2">
                    <span className="flex size-6 items-center justify-center rounded border border-hairline bg-white/[0.04] text-[9px] text-muted">
                      {row.company.slice(0, 1)}
                    </span>
                    <span className="text-[11px] text-soft">{row.company}</span>
                  </div>
                </td>
                <td className={tableClasses.td}>
                  <span className="inline-flex h-6 items-center rounded-md border border-white/10 bg-white/[0.04] px-2 text-[9px] text-muted">
                    {row.category}
                  </span>
                </td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{row.type}</td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{row.date}</td>
                <td className={tableClasses.td}>
                  <Badge tone={row.status === "Active" ? "green" : "neutral"} dot>
                    {row.status}
                  </Badge>
                </td>
                <td className={cn(tableClasses.td, "text-right")}>
                  <div className="flex items-center justify-end gap-1.5">
                    <IconButton label={`View ${row.title}`} icon="eye" className="size-7 rounded-md border-transparent bg-transparent" />
                    <IconButton label={`Delete ${row.title}`} icon="trash" className="size-7 rounded-md border-transparent bg-transparent" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {INSIGHTS.map((insight) => (
          <li key={insight.label} className="flex flex-col gap-3 rounded-xl border border-hairline bg-elevated p-5">
            <div className="flex items-center gap-2 text-muted">
              <Icon name={insight.icon} className="size-4" />
              <p className="text-[11px]">{insight.label}</p>
            </div>
            <p className="text-[26px] font-semibold leading-8 tracking-[-0.4px] text-soft">
              {insight.value}
            </p>
            <p className={cn("text-[10px]", insight.tone)}>{insight.note}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
