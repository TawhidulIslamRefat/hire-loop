import Image from "next/image";
import Link from "next/link";

import SectionHeading from "./section-heading";
import { ArrowRight } from "./icons";

const ASSET_BASE = "/figma/landing";

const JOB_DETAILS = [
  {
    label: "New York, USA",
    icon: `${ASSET_BASE}/icon-job-location.svg`,
    width: 13,
    height: 14.334,
  },
  {
    label: "Hybrid",
    icon: `${ASSET_BASE}/icon-job-schedule.svg`,
    width: 13.6657,
    height: 13.8341,
  },
  {
    label: "€25–€40/hour",
    icon: `${ASSET_BASE}/icon-job-salary.svg`,
    width: 14.334,
    height: 14.334,
  },
];

const JOBS = Array.from({ length: 6 }, (_, index) => ({
  id: `frontend-developer-${index + 1}`,
  title: "Frontend Developer",
  description:
    "Showcase your commitment to diversity and inclusion by highlighting initiatives",
}));

function JobCard({ job }) {
  return (
    <article className="flex h-full flex-col justify-between gap-8 rounded-3xl bg-[#151516] p-6 pt-8 lg:h-[363px]">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3 text-white">
          <h3 className="max-w-[344px] font-body text-2xl font-medium leading-[1.3] tracking-[-1.6px] lg:text-[32px]">
            {job.title}
          </h3>
          <p className="max-w-[344px] font-body text-[15px] font-normal leading-[1.7] tracking-[-0.32px] text-white/60 lg:text-[16px]">
            {job.description}
          </p>
        </div>

        <ul className="flex max-w-[344px] flex-wrap gap-2">
          {JOB_DETAILS.map((detail) => (
            <li
              key={detail.label}
              className="inline-flex items-center justify-center gap-2 rounded-3xl bg-[#1f1f1f] px-3 py-1.5"
            >
              <Image
                src={detail.icon}
                alt=""
                width={detail.width}
                height={detail.height}
                className="size-4 shrink-0"
                unoptimized
              />
              <span className="whitespace-nowrap font-label text-sm font-medium leading-[1.7] tracking-[0.08em] text-white">
                {detail.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Link
        href={`/jobs/${job.id}`}
        className="inline-flex w-fit items-center gap-1 rounded-xl bg-[#151516] px-6 py-3.5 font-heading text-base font-semibold leading-[1.7] tracking-[-0.32px] text-white transition-colors hover:text-white/70"
      >
        Apply Now
        <ArrowRight className="size-6" />
      </Link>
    </article>
  );
}

export default function Jobs() {
  return (
    <section
      aria-labelledby="jobs-heading"
      className="w-full bg-ink px-5 py-[72px] text-white sm:px-8 md:px-10 lg:px-[60px] lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center">
        <SectionHeading
          id="jobs-heading"
          eyebrow="Smart job discovery"
          title="The roles you'd never find by searching"
        />

        <div className="mt-12 grid w-full grid-cols-1 gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {JOBS.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>

        <Link
          href="/jobs"
          className="mt-10 inline-flex h-[58px] items-center justify-center rounded-xl bg-white px-6 py-4 font-heading text-lg font-semibold leading-[1.45] text-[#0b0b14] shadow-[inset_0px_3px_10px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/90"
        >
          View all job open
        </Link>
      </div>
    </section>
  );
}
