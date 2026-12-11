import Link from "next/link";

import { RECENT_APPLICATIONS } from "../_components/dashboard/data";
import { FloatingAction } from "../_components/dashboard/app-shell";
import { Badge, PageHeader, Panel, StatCard, cn, tableClasses } from "../_components/dashboard/ui";
import { Avatar } from "../_components/dashboard/ui";

const STATS = [
  { label: "Total Job Posts", value: "48", icon: "file" },
  { label: "Total Applicants", value: "1,284", icon: "users" },
  { label: "Active Jobs", value: "18", icon: "sparkles" },
  { label: "Jobs Closed", value: "32", icon: "check-circle" },
];

export default function RecruiterDashboardPage() {
  return (
    <>
      <PageHeader title="Welcome back, Alex Sterling" titleClassName="text-[26px] leading-8" />

      <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map((stat) => (
          <li key={stat.label}>
            <StatCard
              layout="icon-top"
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              className="h-full gap-4 py-5"
            />
          </li>
        ))}
      </ul>

      <section aria-labelledby="recent-apps-heading" className="mt-6">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="recent-apps-heading"
            className="text-[18px] font-semibold leading-7 tracking-[-0.3px] text-soft"
          >
            Recent Applications
          </h2>
          <Link
            href="/recruiter/applications"
            className="text-[11px] text-muted transition-colors hover:text-soft"
          >
            View all
          </Link>
        </div>

        <Panel className="mt-3.5 p-5">
          <div className="overflow-x-auto">
            <table className={cn(tableClasses.table, "min-w-[720px]")}>
              <thead>
                <tr className="border-b border-hairline">
                  <th className={cn(tableClasses.th, "pl-2")}>Candidate Name</th>
                  <th className={tableClasses.th}>Role</th>
                  <th className={tableClasses.th}>Date Applied</th>
                  <th className={tableClasses.th}>Experience</th>
                  <th className={tableClasses.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_APPLICATIONS.map((application) => (
                  <tr key={application.id} className={tableClasses.row}>
                    <td className={cn(tableClasses.td, "pl-2")}>
                      <div className="flex items-center gap-3">
                        <Avatar name={application.name} size="sm" />
                        <span className="text-[12px] font-medium text-soft">
                          {application.name}
                        </span>
                      </div>
                    </td>
                    <td className={cn(tableClasses.td, "text-[12px] text-muted")}>
                      {application.role}
                    </td>
                    <td className={cn(tableClasses.td, "text-[12px] text-muted")}>
                      {application.date}
                    </td>
                    <td className={cn(tableClasses.td, "text-[12px] text-muted")}>
                      {application.experience}
                    </td>
                    <td className={tableClasses.td}>
                      <Badge tone={application.tone}>{application.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </section>

      <FloatingAction href="/recruiter/jobs/new" label="Post a new job" />
    </>
  );
}
