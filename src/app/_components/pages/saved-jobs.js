"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Icon } from "../dashboard/icons";
import { getJobById, SAVED_JOBS } from "../dashboard/data";
import { cn } from "../dashboard/ui";

const TABS = ["All Saved", "Design (8)", "Engineering (12)", "Product (4)"];

const CATEGORY = {
  "senior-product-designer": "Design",
  "frontend-engineer": "Engineering",
  "staff-ux-researcher": "Design",
  "full-stack-developer": "Engineering",
  "design-systems-lead": "Product",
};

function MiniStat({ icon, label, value, tone = "default" }) {
  return (
    <div className="flex min-w-[150px] items-center gap-3 rounded-lg border border-hairline bg-elevated px-4 py-2.5">
      <span className={cn("shrink-0", tone === "amber" ? "text-amber-400" : "text-white/70")}>
        <Icon name={icon} className="size-[18px]" />
      </span>
      <div>
        <p className="text-[10px] leading-4 text-muted">{label}</p>
        <p className="text-[20px] font-semibold leading-6 text-soft">{value}</p>
      </div>
    </div>
  );
}

function SavedJobRow({ entry, saved, onToggle }) {
  const job = getJobById(entry.jobId);

  if (!job) return null;

  const closingSoon = entry.closing?.startsWith("Closes");
  const actionIsApply = entry.action === "Apply Now";
  const actionIsDanger = entry.action === "Remove from List";

  return (
    <article
      className={cn(
        "flex flex-col gap-4 rounded-xl border border-hairline bg-elevated p-5 sm:flex-row sm:items-center",
        entry.closed && "opacity-45",
      )}
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-hairline bg-[#101013] text-[18px] font-semibold text-white/80">
        {job.company.slice(0, 1)}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-[17px] font-semibold leading-6 tracking-[-0.2px] text-soft">
            {entry.closed ? (
              job.title
            ) : (
              <Link href={`/jobs/${job.id}`} className="hover:underline">
                {job.title}
              </Link>
            )}
          </h2>
          <span className="inline-flex h-6 items-center rounded border border-hairline px-2 text-[9px] font-medium uppercase tracking-[0.1em] text-muted">
            {job.company}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-2">
          <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-hairline bg-white/[0.03] px-2.5 text-[11px] text-muted">
            <Icon name="map-pin" className="size-3.5" />
            {job.location}
          </span>
          <span className="inline-flex h-7 items-center gap-1.5 rounded-md border border-hairline bg-white/[0.03] px-2.5 text-[11px] text-muted">
            <Icon name="dollar" className="size-3.5" />
            {job.salary}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-3">
        <div className="text-left sm:text-right">
          <p className="flex items-center gap-1.5 text-[10px] text-muted sm:justify-end">
            <Icon name="clock" className="size-3" />
            {entry.saved}
          </p>
          {entry.closing ? (
            <p
              className={cn(
                "mt-0.5 text-[10px]",
                closingSoon ? "text-amber-400" : "text-red-400",
              )}
            >
              {entry.closing}
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`${saved ? "Remove" : "Save"} ${job.title}`}
            aria-pressed={saved}
            onClick={() => onToggle(entry.jobId)}
            className={cn(
              "inline-flex size-9 items-center justify-center rounded-lg border transition-colors",
              saved
                ? "border-white/20 bg-white/10 text-soft"
                : "border-hairline text-muted hover:text-soft",
            )}
          >
            <Icon name="bookmark" className="size-4" />
          </button>

          {actionIsApply ? (
            <Link
              href={`/jobs/${job.id}`}
              className="inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md bg-white px-3.5 text-[11px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              Apply Now
            </Link>
          ) : (
            <button
              type="button"
              className={cn(
                "inline-flex h-8 items-center justify-center whitespace-nowrap rounded-md border border-hairline px-3.5 text-[11px] font-medium transition-colors",
                actionIsDanger
                  ? "text-red-400 hover:bg-red-400/10"
                  : "text-muted hover:bg-white/5 hover:text-soft",
              )}
            >
              {entry.action}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default function SavedJobsPage() {
  const [tab, setTab] = useState(TABS[0]);
  const [saved, setSaved] = useState(() => new Set(SAVED_JOBS.map((entry) => entry.jobId)));

  const toggleSaved = (id) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const entries = useMemo(() => {
    if (tab === TABS[0]) return SAVED_JOBS;
    const category = tab.split(" ")[0];
    return SAVED_JOBS.filter((entry) => CATEGORY[entry.jobId] === category);
  }, [tab]);

  return (
    <>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.7px] text-soft">
            Saved Jobs
          </h1>
          <p className="mt-1 text-[13px] leading-5 text-muted">
            Manage and track your bookmarked opportunities.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <MiniStat icon="bookmark" label="Total Saved" value="24" />
          <MiniStat icon="clock" label="Closing Soon" value="3" tone="amber" />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-hairline bg-elevated p-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-1">
          {TABS.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              aria-pressed={tab === item}
              className={cn(
                "inline-flex h-8 items-center rounded-md px-3 text-[11px] font-medium transition-colors",
                tab === item
                  ? "bg-white text-[#0b0b14]"
                  : "text-muted hover:bg-white/5 hover:text-soft",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 px-1">
          <label htmlFor="saved-sort" className="text-[10px] text-muted">
            Sort by:
          </label>
          <div className="relative">
            <select
              id="saved-sort"
              defaultValue="Recently Saved"
              className="h-8 appearance-none rounded-md border border-hairline bg-elevated-2 pl-2.5 pr-7 text-[11px] text-soft focus:outline-none"
            >
              <option>Recently Saved</option>
              <option>Closing Soon</option>
              <option>Company A–Z</option>
            </select>
            <Icon
              name="chevron-down"
              className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-4">
        {entries.map((entry) => (
          <SavedJobRow
            key={entry.jobId}
            entry={entry}
            saved={saved.has(entry.jobId)}
            onToggle={toggleSaved}
          />
        ))}
      </div>

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          className="inline-flex h-9 items-center gap-2 rounded-lg px-4 text-[12px] text-muted transition-colors hover:bg-white/5 hover:text-soft"
        >
          Load More
          <Icon name="chevron-down" className="size-3.5" />
        </button>
      </div>
    </>
  );
}
