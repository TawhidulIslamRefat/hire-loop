import Link from "next/link";

import { RECRUITER_JOBS } from "../../_components/dashboard/data";
import { Icon } from "../../_components/dashboard/icons";
import {
  Badge,
  IconButton,
  PageHeader,
  cn,
  tableClasses,
} from "../../_components/dashboard/ui";

export default function ManageJobsPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px] text-muted">
        <Link href="/recruiter/jobs" className="transition-colors hover:text-soft">
          Manage Jobs
        </Link>
        <Icon name="chevron-right" className="size-3" />
        <span>Job Listings &amp; Postings</span>
      </nav>

      <div className="mt-2">
        <PageHeader
          title="Manage Job Posts"
          subtitle="Review live listings, monitor applicants, and update job details across your organization."
          titleClassName="text-[28px] leading-9"
        >
          <Link
            href="/recruiter/jobs/new"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand px-3.5 text-[11px] font-medium text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#746cff]"
          >
            <Icon name="plus" className="size-3.5" />
            New Job Post
          </Link>
        </PageHeader>
      </div>

      <div className={cn(tableClasses.wrap, "mt-5")}>
        <table className={cn(tableClasses.table, "min-w-[1120px]")}>
          <thead>
            <tr className={tableClasses.headRow}>
              <th className={tableClasses.th}>Job Title &amp; Dept</th>
              <th className={tableClasses.th}>Company &amp; Location</th>
              <th className={tableClasses.th}>Type</th>
              <th className={tableClasses.th}>Compensation</th>
              <th className={tableClasses.th}>Applicants</th>
              <th className={tableClasses.th}>Status</th>
              <th className={tableClasses.th}>Deadline</th>
              <th className={cn(tableClasses.th, "text-right")}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {RECRUITER_JOBS.map((job) => (
              <tr key={job.id} className={tableClasses.row}>
                <td className={tableClasses.td}>
                  <div className="flex items-center gap-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-white/[0.03] text-[11px] text-muted">
                      <Icon name="briefcase" className="size-4" />
                    </span>
                    <div>
                      <p className="text-[12px] font-medium text-soft">{job.title}</p>
                      <p className="text-[10px] text-muted">{job.department}</p>
                    </div>
                  </div>
                </td>
                <td className={tableClasses.td}>
                  <p className="text-[11px] text-soft">{job.company}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-muted">
                    <Icon name="map-pin" className="size-3" />
                    {job.location}
                  </p>
                </td>
                <td className={cn(tableClasses.td, "text-[11px] text-muted")}>{job.type}</td>
                <td className={cn(tableClasses.td, "text-[11px] text-soft")}>{job.salary}</td>
                <td className={tableClasses.td}>
                  <span className="flex items-center gap-1.5 text-[11px] text-muted">
                    <Icon name="users" className="size-3.5" />
                    <span className="text-soft">{job.applicants}</span> Candidates
                  </span>
                </td>
                <td className={tableClasses.td}>
                  <Badge tone={job.status === "Active" ? "green" : "neutral"} dot>
                    {job.status}
                  </Badge>
                </td>
                <td className={tableClasses.td}>
                  <p className="text-[11px] text-soft">{job.deadline}</p>
                  <p
                    className={cn(
                      "mt-0.5 text-[10px]",
                      job.posted === "Closed" ? "text-red-400" : "text-muted",
                    )}
                  >
                    {job.posted}
                  </p>
                </td>
                <td className={cn(tableClasses.td, "text-right")}>
                  <div className="flex items-center justify-end gap-1.5">
                    <Link
                      href={`/recruiter/jobs/new?edit=${job.id}`}
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-brand/25 bg-brand/10 px-2 text-[10px] font-medium text-[#b9b3ff] transition-colors hover:bg-brand/20"
                    >
                      <Icon name="pencil" className="size-3" />
                      Update
                    </Link>
                    <IconButton label={`Delete ${job.title}`} icon="trash" className="size-7 rounded-md" />
                    <IconButton label={`More actions for ${job.title}`} icon="menu" className="size-7 rounded-md" />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
