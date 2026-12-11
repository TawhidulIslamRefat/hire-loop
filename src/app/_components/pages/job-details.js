import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Icon } from "../dashboard/icons";
import { getJobById } from "../dashboard/data";

const INFO_ITEMS = [
  { key: "salary", label: "Salary Range", icon: "card" },
  { key: "location", label: "Location", icon: "map-pin" },
  { key: "type", label: "Job Type", icon: "clock" },
  { key: "experience", label: "Experience", icon: "chart" },
];

const BENEFIT_ICONS = ["shield", "dollar", "briefcase", "sparkles"];

function Section({ title, children, className = "" }) {
  return (
    <section className={`border-b border-hairline px-6 py-6 last:border-b-0 lg:px-8 ${className}`}>
      <h2 className="text-[20px] font-semibold leading-7 tracking-[-0.3px] text-soft">{title}</h2>
      <div className="mt-3.5 text-[13px] leading-6 text-muted">{children}</div>
    </section>
  );
}

export default async function JobDetailsPage({ params }) {
  const { id } = await params;
  const job = getJobById(id);

  if (!job) notFound();

  const infoValues = {
    salary: job.salary,
    location: job.location,
    type: job.type,
    experience: job.seniority === "Senior" ? "5+ Years" : `${job.seniority} level`,
  };

  return (
    <main id="main-content" className="min-h-screen bg-app pb-20 pt-[100px] text-soft lg:pt-[118px]">
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-[60px]">
        <div className="mx-auto w-full max-w-[1280px]">
          <header className="flex flex-col gap-5 rounded-xl border border-hairline bg-elevated p-5 shadow-[0px_1px_1px_rgba(0,0,0,0.35)] sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-hairline bg-[#101013] text-[24px] font-semibold text-white/80">
                {job.company.slice(0, 1)}
              </span>
              <div className="min-w-0">
                <h1 className="truncate text-[24px] font-semibold leading-8 tracking-[-0.5px] text-soft">
                  {job.title}
                </h1>
                <p className="mt-1 flex flex-wrap items-center gap-2 text-[14px] leading-5 text-muted">
                  <span className="font-medium text-soft/90">{job.company}</span>
                  <span aria-hidden="true">•</span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-400">
                    <Icon name="check-circle" className="size-4" />
                    Verified Employer
                  </span>
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                aria-label={`Save ${job.title}`}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-hairline bg-white/[0.03] text-muted transition-colors hover:bg-white/[0.07] hover:text-soft"
              >
                <Icon name="bookmark" className="size-[18px]" />
              </button>
              <Link
                href={`/get-started?job=${job.id}`}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-white px-5 text-[13px] font-semibold text-[#0b0b14] transition-colors hover:bg-white/90"
              >
                Apply Now
              </Link>
            </div>
          </header>

          <ul className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {INFO_ITEMS.map((item) => (
              <li
                key={item.key}
                className="flex flex-col gap-3 rounded-xl border border-hairline bg-elevated p-5"
              >
                <Icon name={item.icon} className="size-[18px] text-muted" />
                <div>
                  <p className="text-[10px] font-medium uppercase leading-4 tracking-[0.12em] text-muted">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[13px] font-semibold leading-5 text-soft">
                    {infoValues[item.key]}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_408px]">
            <div className="overflow-hidden rounded-xl border border-hairline bg-elevated">
              <Section title="Job Description">
                <p>{job.description}</p>
              </Section>

              <Section title="Responsibilities">
                <ul className="flex flex-col gap-3">
                  {job.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Requirements">
                <ul className="flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <li key={skill}>
                      <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-hairline bg-white/[0.03] px-2.5 text-[11px] font-medium text-soft">
                        <Icon name="sparkles" className="size-3.5 text-muted" />
                        {skill}
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {job.requirements.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </Section>

              <Section title="Benefits">
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {job.benefits.map((benefit, index) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-soft">
                        <Icon name={BENEFIT_ICONS[index % BENEFIT_ICONS.length]} className="size-4" />
                      </span>
                      <span className="text-[13px] font-medium text-soft">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Section>
            </div>

            <aside className="rounded-xl border border-hairline bg-elevated p-5 lg:sticky lg:top-6">
              <h2 className="text-[22px] font-semibold leading-7 tracking-[-0.3px] text-soft">
                Company Overview
              </h2>

              <div className="relative mt-4 aspect-[16/9] overflow-hidden rounded-lg border border-hairline">
                <Image
                  src="/figma/pages/company-office.png"
                  alt={`${job.company} office`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 368px"
                  className="object-cover"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              <dl className="mt-4 divide-y divide-white/[0.06] text-[13px]">
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Size</dt>
                  <dd className="text-right text-soft">{job.companyInfo.size}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-[10px] font-medium uppercase tracking-[0.12em] text-muted">Industry</dt>
                  <dd className="text-right text-soft">{job.companyInfo.industry}</dd>
                </div>
              </dl>

              <a
                href={`https://${job.companyInfo.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex h-10 w-full items-center justify-center rounded-lg border border-hairline bg-white/[0.03] text-[12px] font-medium text-soft transition-colors hover:bg-white/[0.07]"
              >
                Visit Website
              </a>
            </aside>
          </div>
        </div>
      </div>
    </main>
  );
}
