"use client";

import Link from "next/link";
import { useState } from "react";

import { APPLICATIONS } from "../dashboard/data";
import { Icon } from "../dashboard/icons";
import {
  Badge,
  EmptyState,
  PageHeader,
  Pagination,
  cn,
  tableClasses,
} from "../dashboard/ui";

const STATS = [
  { label: "Total Applied", value: "24" },
  { label: "Shortlisted", value: "8" },
  { label: "Interviews", value: "3" },
  { label: "Success Rate", value: "12%", accent: true },
];

export default function ApplicationsPage() {
  const [tab, setTab] = useState("Active");

  return (
    <>
      <PageHeader
        title="My Applications"
        subtitle="Track your job applications and interview progress in real-time."
        titleClassName="text-[26px] leading-8"
      >
        <div
          role="group"
          aria-label="Application views"
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-hairline bg-elevated p-1"
        >
          {["Active", "Archived"].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={tab === item}
              onClick={() => setTab(item)}
              className={cn(
                "inline-flex h-7 items-center rounded-md px-3 text-[11px] font-medium transition-colors",
                tab === item
                  ? "bg-white text-[#0b0b14]"
                  : "text-muted hover:bg-white/5 hover:text-soft",
              )}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
        >
          <Icon name="download" className="size-3.5" />
          Export PDF
        </button>
      </PageHeader>

      <ul className="mt-5 grid grid-cols-2 gap-4 xl:grid-cols-4">
        {STATS.map((stat) => (
          <li
            key={stat.label}
            className="rounded-xl border border-hairline bg-elevated px-5 py-4"
          >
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

      <div className="mt-5">
        {tab === "Active" ? (
          <div className={tableClasses.wrap}>
            <table className={tableClasses.table}>
              <thead>
                <tr className={tableClasses.headRow}>
                  <th className={tableClasses.th}>Job Title</th>
                  <th className={tableClasses.th}>Company</th>
                  <th className={tableClasses.th}>Applied</th>
                  <th className={tableClasses.th}>Status</th>
                  <th className={cn(tableClasses.th, "text-right")}>Action</th>
                </tr>
              </thead>
              <tbody>
                {APPLICATIONS.map((application) => (
                  <tr key={application.id} className={tableClasses.row}>
                    <td className={tableClasses.td}>
                      <div className="flex items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-md border border-hairline bg-white/[0.03] text-[11px] font-semibold text-soft">
                          {application.logo}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-[12px] font-medium text-soft">
                            {application.title}
                          </p>
                          <p className="truncate text-[10px] text-muted">{application.meta}</p>
                        </div>
                      </div>
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-[12px] text-muted">{application.company}</span>
                    </td>
                    <td className={tableClasses.td}>
                      <span className="text-[12px] text-muted">{application.applied}</span>
                    </td>
                    <td className={tableClasses.td}>
                      <Badge tone={application.tone}>{application.status}</Badge>
                    </td>
                    <td className={cn(tableClasses.td, "text-right")}>
                      <Link
                        href={`/jobs/${application.id}`}
                        className="text-[11px] text-muted underline-offset-4 transition-colors hover:text-soft hover:underline"
                      >
                        Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex flex-col gap-3 border-t border-hairline px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] text-muted">Showing 1-5 of 24 applications</p>
              <Pagination pages={4} current={1} />
            </div>
          </div>
        ) : (
          <EmptyState
            icon="file"
            title="No archived applications"
            description="Applications you archive will show up here. Active applications stay visible in the Active tab."
          />
        )}
      </div>
    </>
  );
}
