import Link from "next/link";

import { Icon } from "../../../_components/dashboard/icons";

const inputClass =
  "h-11 w-full rounded-lg border border-hairline bg-elevated-2 px-3 text-[12px] text-soft placeholder:text-muted focus:border-white/20 focus:outline-none";
const labelClass = "flex items-center gap-1 text-[11px] font-medium leading-4 text-soft";

function SectionHeading({ number, children }) {
  return (
    <h2 className="flex items-center gap-2 text-[13px] font-medium leading-5 text-soft">
      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
      {number}. {children}
    </h2>
  );
}

function FieldLabel({ htmlFor, children, hint, required }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={htmlFor} className={labelClass}>
        {children}
        {required ? <span className="text-brand">*</span> : null}
      </label>
      {hint ? <span className="text-[10px] text-muted">{hint}</span> : null}
    </div>
  );
}

export default function PostJobPage() {
  return (
    <>
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[10px] text-muted">
        <Link href="/recruiter/jobs" className="transition-colors hover:text-soft">
          Manage Jobs
        </Link>
        <Icon name="chevron-right" className="size-3" />
        <span className="text-muted">Create New Listing</span>
      </nav>

      <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[30px] font-semibold leading-9 tracking-[-0.6px] text-soft">
            Post a New Job
          </h1>
          <p className="mt-1 text-[12px] leading-5 text-muted">
            Fill in the position specifications to attract qualified talent across our network.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-brand px-4 text-[12px] font-medium text-white shadow-[inset_0px_1px_0px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-[#746cff]"
        >
          Publish Job
          <Icon name="arrow-right" className="size-4" />
        </button>
      </div>

      <form className="mt-8 flex flex-col gap-9">
        <section className="flex flex-col gap-4">
          <SectionHeading number={1}>Basic Information</SectionHeading>

          <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor="job-title" required>
              Job Title
            </FieldLabel>
            <input
              id="job-title"
              defaultValue="Frontend Developer"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="company-name" required>
                Company Name
              </FieldLabel>
              <div className="relative">
                <Icon name="building" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input
                  id="company-name"
                  defaultValue="HirePulse Network"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="job-category" required>
                Job Category
              </FieldLabel>
              <div className="relative">
                <select id="job-category" defaultValue="Engineering & Tech" className={`${inputClass} appearance-none pr-9`}>
                  <option>Engineering &amp; Tech</option>
                  <option>Design</option>
                  <option>Marketing</option>
                  <option>Operations</option>
                </select>
                <Icon name="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              </div>
            </div>
          </div>

          <fieldset className="flex flex-col gap-2">
            <legend className={labelClass}>
              Job Type <span className="text-brand">*</span>
            </legend>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {["Full-time", "Part-time", "Contract", "Internship"].map((type) => (
                <label key={type} className="cursor-pointer">
                  <input
                    type="radio"
                    name="job-type"
                    value={type}
                    defaultChecked={type === "Full-time"}
                    className="peer sr-only"
                  />
                  <span className="flex h-10 items-center justify-center rounded-lg border border-hairline bg-elevated-2 text-[11px] text-muted transition-colors peer-checked:border-brand/60 peer-checked:bg-brand/10 peer-checked:text-soft">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeading number={2}>Location, Compensation &amp; Timeline</SectionHeading>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-hairline bg-elevated p-3.5">
            <input type="checkbox" className="peer sr-only" />
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-muted">
              <Icon name="globe" className="size-4" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="text-[12px] font-medium text-soft">Remote Work Allowed (isRemote)</span>
              <span className="text-[10px] text-muted">
                Enable worldwide or distributed candidate applications
              </span>
            </span>
            <span className="flex h-6 w-11 shrink-0 items-center rounded-full bg-white/15 p-0.5 transition-colors peer-checked:bg-brand peer-checked:[&>span]:translate-x-5">
              <span className="size-5 rounded-full bg-white shadow-sm transition-transform" />
            </span>
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="job-location" hint="Required">
                Job Location (location)
              </FieldLabel>
              <div className="relative">
                <Icon name="map-pin" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input id="job-location" defaultValue="New York, USA" className={`${inputClass} pl-9`} />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="job-deadline">Application Deadline (deadline)</FieldLabel>
              <div className="relative">
                <Icon name="calendar" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input
                  id="job-deadline"
                  type="date"
                  defaultValue="2025-05-30"
                  className={`${inputClass} pl-9 [color-scheme:dark]`}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="salary-min">Min Salary / Rate</FieldLabel>
              <div className="relative">
                <Icon name="dollar" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input id="salary-min" type="number" defaultValue={25} className={`${inputClass} pl-9`} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="salary-max">Max Salary / Rate</FieldLabel>
              <div className="relative">
                <Icon name="dollar" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
                <input id="salary-max" type="number" defaultValue={40} className={`${inputClass} pl-9`} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <FieldLabel htmlFor="salary-frequency">Frequency</FieldLabel>
              <div className="relative">
                <select id="salary-frequency" defaultValue="per hour" className={`${inputClass} appearance-none pr-9`}>
                  <option>per hour</option>
                  <option>per month</option>
                  <option>per year</option>
                </select>
                <Icon name="chevron-down" className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
              </div>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <SectionHeading number={3}>Responsibilities &amp; Requirements</SectionHeading>

          <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor="job-responsibilities" required>
              Key Responsibilities
            </FieldLabel>
            <textarea
              id="job-responsibilities"
              rows={3}
              defaultValue="Showcase your commitment to delivering exceptional user interfaces and digital experiences. You will collaborate directly with systems designers and backend engineers to craft responsive, micro-interaction rich products."
              className="w-full resize-none rounded-lg border border-hairline bg-elevated-2 px-3 py-2.5 text-[12px] leading-5 text-soft placeholder:text-muted focus:border-white/20 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <FieldLabel htmlFor="job-qualifications" required>
              Qualifications &amp; Requirements
            </FieldLabel>
            <textarea
              id="job-qualifications"
              rows={4}
              defaultValue={"• 3+ years of experience with React, TypeScript, and modern state architectures\n• Solid understanding of DOM performance and component-driven designs\n• Experience partnering closely with product teams and UI/UX designers"}
              className="w-full resize-none rounded-lg border border-hairline bg-elevated-2 px-3 py-2.5 text-[12px] leading-5 text-soft placeholder:text-muted focus:border-white/20 focus:outline-none"
            />
          </div>
        </section>
      </form>
    </>
  );
}
