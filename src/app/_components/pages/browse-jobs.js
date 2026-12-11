"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { Icon } from "../dashboard/icons";
import { cn } from "../dashboard/ui";
import { FILTER_GROUPS, JOBS } from "../dashboard/data";

const SORT_OPTIONS = ["Most Recent", "Highest Salary", "Company A–Z"];

function BookmarkButton({ job, saved, onToggle }) {
  return (
    <button
      type="button"
      aria-label={saved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`}
      aria-pressed={saved}
      onClick={() => onToggle(job.id)}
      className={cn(
        "relative z-10 inline-flex size-10 shrink-0 items-center justify-center rounded-lg border transition-colors",
        saved
          ? "border-white/20 bg-white/10 text-white"
          : "border-transparent text-muted hover:border-hairline hover:bg-white/5 hover:text-soft",
      )}
    >
      <Icon name="bookmark" className="size-[18px]" />
    </button>
  );
}

function JobTag({ icon, children, tone = "default" }) {
  return (
    <span
      className={cn(
        "inline-flex h-[30px] items-center gap-2 rounded-[6px] border px-3 text-[13px] font-medium leading-none",
        tone === "green" && "border-emerald-400/20 bg-emerald-400/10 text-emerald-400",
        tone === "amber" && "border-amber-400/25 bg-amber-400/10 text-amber-400",
        tone === "default" && "border-hairline bg-white/[0.03] text-muted",
      )}
    >
      <Icon name={icon} className="size-3.5" />
      {children}
    </span>
  );
}

function JobRow({ job, saved, onToggle }) {
  return (
    <article className="group relative flex gap-5 rounded-xl border border-hairline bg-elevated p-[25px] transition-colors hover:border-white/20 lg:min-h-[181px]">
      <Link
        href={`/jobs/${job.id}`}
        aria-label={`View ${job.title} at ${job.company}`}
        className="absolute inset-0 z-0 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
      />

      <span className="relative flex size-16 shrink-0 items-center justify-center rounded-lg border border-hairline bg-[#101013] text-[24px] font-semibold text-white/80">
        {job.company.slice(0, 1)}
      </span>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-[20px] font-semibold leading-7 tracking-[-0.2px] text-soft">
              {job.title}
            </h2>
            <p className="mt-2 truncate text-[16px] leading-[27px] text-muted">
              {job.company} <span className="px-1">•</span> {job.location}
            </p>
          </div>
          <BookmarkButton job={job} saved={saved} onToggle={onToggle} />
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <JobTag icon="dollar">{job.salary}</JobTag>
          <JobTag icon="clock">{job.type}</JobTag>
          {job.easyApply ? (
            <JobTag icon="sparkles" tone="green">
              Easy Apply
            </JobTag>
          ) : null}
          {job.hot ? (
            <JobTag icon="sparkles" tone="amber">
              Hot Job
            </JobTag>
          ) : null}
          {job.seniority && !job.hot && !job.easyApply ? (
            <JobTag icon="sparkles">{job.seniority}</JobTag>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function FilterRow({ item, checked, onChange }) {
  return (
    <label className="flex h-[30px] cursor-pointer items-center gap-3 text-[14px] leading-5 text-soft">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={cn(
          "flex size-[22px] shrink-0 items-center justify-center rounded-[4px] border transition-colors",
          checked
            ? "border-white bg-white text-[#0b0b14]"
            : "border-white/20 bg-white/[0.02]",
        )}
      >
        {checked ? <Icon name="check" className="size-3.5" strokeWidth={2.4} /> : null}
      </span>
      <span className="flex-1">{item.label}</span>
      <span className="text-[14px] text-muted">{item.count}</span>
    </label>
  );
}

export default function BrowseJobsPage() {
  const [query, setQuery] = useState("");
  const [activeQuery, setActiveQuery] = useState("");
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  const [saved, setSaved] = useState(() => new Set());
  const [types, setTypes] = useState({
    "Full-time": true,
    Contract: false,
    Freelance: false,
  });

  const toggleSaved = (id) => {
    setSaved((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jobs = useMemo(() => {
    const normalizedQuery = activeQuery.trim().toLowerCase();
    const activeTypes = Object.entries(types)
      .filter(([, checked]) => checked)
      .map(([label]) => label);

    const filtered = JOBS.filter((job) => {
      const matchesQuery =
        !normalizedQuery ||
        [job.title, job.company, job.location, ...(job.skills ?? [])]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);

      const matchesType =
        activeTypes.length === 0 ||
        activeTypes.some((label) => {
          if (label === "Full-time") {
            return ["Full-time", "Hybrid", "Remote"].includes(job.type);
          }
          if (label === "Contract") {
            return ["Contract", "Part-time"].includes(job.type);
          }
          return job.type === "Freelance";
        });

      return matchesQuery && matchesType;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "Company A–Z") return a.company.localeCompare(b.company);
      if (sort === "Highest Salary") {
        const parse = (value) => Number(value.replace(/[^0-9.]/g, "")) || 0;
        return parse(b.salary) - parse(a.salary);
      }
      return 0;
    });
  }, [activeQuery, sort, types]);

  const hasFilters =
    activeQuery.trim().length > 0 || !types["Full-time"] || types.Contract || types.Freelance;

  return (
    <main id="main-content" className="min-h-screen bg-app pb-16 pt-[88px] text-soft lg:pt-[101px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[60px]">
        <div className="mx-auto w-full max-w-[1320px]">
          <form
            role="search"
            onSubmit={(event) => {
              event.preventDefault();
              setActiveQuery(query);
            }}
            className="flex flex-col gap-4 rounded-xl border border-hairline bg-elevated p-[25px] shadow-[0px_1px_1px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center sm:gap-6"
          >
            <div className="relative flex min-w-0 flex-1 items-center">
              <Icon name="search" className="pointer-events-none absolute left-4 size-[18px] text-muted" />
              <label htmlFor="browse-search" className="sr-only">
                Search by job title, keywords or company
              </label>
              <input
                id="browse-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by job title, keywords..."
                className="h-[59px] w-full rounded-lg border border-hairline bg-elevated-2 pl-11 pr-4 text-[14px] text-soft placeholder:text-muted focus:border-white/20 focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-[59px] shrink-0 items-center justify-center rounded-lg bg-white px-6 text-[14px] font-medium text-[#0b0b14] transition-colors hover:bg-white/90"
            >
              Search Jobs
            </button>
          </form>

          <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-[296px_minmax(0,1fr)]">
            <aside className="rounded-xl border border-hairline bg-elevated p-[25px] shadow-[0px_1px_1px_rgba(0,0,0,0.35)]">
              <h2 className="text-[18px] font-semibold leading-7 text-soft">Filters</h2>
              <div className="mt-6 flex flex-col gap-3">
                <p className="text-[16px] font-semibold leading-[27px] text-soft">Job Type</p>
                <div className="flex flex-col gap-1">
                  {FILTER_GROUPS["Job Type"].map((item) => (
                    <FilterRow
                      key={item.label}
                      item={item}
                      checked={types[item.label]}
                      onChange={() =>
                        setTypes((current) => ({
                          ...current,
                          [item.label]: !current[item.label],
                        }))
                      }
                    />
                  ))}
                </div>
              </div>
            </aside>

            <section aria-labelledby="browse-results-heading">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1
                  id="browse-results-heading"
                  className="text-[18px] font-semibold leading-7 tracking-[-0.2px] text-soft"
                >
                  Found {hasFilters ? jobs.length : "1,248"} Professional Jobs
                </h1>

                <div className="flex items-center gap-3">
                  <label htmlFor="browse-sort" className="text-[12px] text-muted">
                    Sort by:
                  </label>
                  <div className="relative">
                    <select
                      id="browse-sort"
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                      className="h-9 w-[141px] appearance-none rounded-lg border border-hairline bg-elevated pl-3 pr-8 text-[13px] text-soft focus:border-white/20 focus:outline-none"
                    >
                      {SORT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <Icon
                      name="chevron-down"
                      className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                {jobs.length > 0 ? (
                  jobs.map((job) => (
                    <JobRow
                      key={job.id}
                      job={job}
                      saved={saved.has(job.id)}
                      onToggle={toggleSaved}
                    />
                  ))
                ) : (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-white/10 px-6 py-16 text-center">
                    <span className="flex size-11 items-center justify-center rounded-full bg-white/5 text-muted">
                      <Icon name="search" className="size-5" />
                    </span>
                    <p className="text-sm font-medium text-soft">No jobs match your search</p>
                    <p className="max-w-sm text-xs leading-5 text-muted">
                      Try a different job title, company, or clear the filters.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setActiveQuery("");
                        setTypes({ "Full-time": true, Contract: false, Freelance: false });
                      }}
                      className="mt-1 text-[12px] font-medium text-white underline underline-offset-4"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </div>

              <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-1.5 lg:mt-[84px]">
                <button
                  type="button"
                  aria-label="Previous page"
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="chevron-left" className="size-4" />
                </button>
                {["1", "2", "3", "…", "42"].map((page, index) => (
                  <button
                    key={`${page}-${index}`}
                    type="button"
                    aria-current={page === "1" ? "page" : undefined}
                    className={cn(
                      "inline-flex size-8 items-center justify-center rounded-md text-[12px] transition-colors",
                      page === "1"
                        ? "bg-white font-medium text-[#0b0b14]"
                        : "text-muted hover:bg-white/5 hover:text-soft",
                      page === "…" && "pointer-events-none",
                    )}
                  >
                    {page}
                  </button>
                ))}
                <button
                  type="button"
                  aria-label="Next page"
                  className="inline-flex size-8 items-center justify-center rounded-md text-muted transition-colors hover:bg-white/5 hover:text-soft"
                >
                  <Icon name="chevron-right" className="size-4" />
                </button>
              </nav>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
