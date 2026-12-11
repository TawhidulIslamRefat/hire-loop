import Image from "next/image";
import Link from "next/link";

import CallToAction from "../_components/cta";
import { COMPANIES } from "../_components/dashboard/data";

const COMPANY_BLURBS = {
  "Nexus Lab": "Product studio building calm, useful tools for modern teams.",
  Quantum: "Infrastructure for the next decade of applied artificial intelligence.",
  Vanguard: "Long-term investing products that put clients first.",
  CloudScale: "Observability and reliability for high-growth engineering teams.",
  Humanize: "Human-centred research and design partner for ambitious brands.",
  "TechFlow Systems": "Workflow automation for complex operational teams.",
};

export const metadata = {
  title: "Companies — HireLoop",
  description:
    "Discover world-class companies hiring on HireLoop. Explore open roles, industries and locations.",
};

export default function CompaniesPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ink">
      <section className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-10 px-5 pb-12 pt-[136px] text-white sm:px-8 md:pt-[170px] lg:grid-cols-[minmax(0,1fr)_520px] lg:gap-16 lg:px-[60px] lg:pb-20 lg:pt-[190px]">
        <div className="flex flex-col items-start">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
            <p className="font-eyebrow text-sm uppercase leading-[1.2] text-white/80 sm:text-base lg:text-[20px]">
              Companies
            </p>
          </div>

          <h1 className="mt-4 font-heading text-[38px] font-semibold leading-[1.15] tracking-[-1.1px] sm:text-[48px] lg:text-[56px]">
            Work where you do your best work
          </h1>
          <p className="mt-4 max-w-[560px] font-heading text-base font-normal leading-[1.6] text-white/70 sm:text-[18px] lg:text-[20px]">
            Browse the teams hiring on HireLoop. Every company is reviewed for
            transparent salaries, real roles and a human application process.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/jobs"
              className="inline-flex h-[52px] items-center justify-center rounded-xl bg-primary px-6 font-ui text-[16px] font-medium leading-[1.45] text-white shadow-[inset_0px_3px_10px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-primary-hover lg:text-[18px]"
            >
              Browse open roles
            </Link>
            <Link
              href="/get-started"
              className="inline-flex h-[52px] items-center justify-center rounded-xl border border-white/15 px-6 font-ui text-[16px] font-medium leading-[1.45] text-white transition-colors hover:bg-white/5 lg:text-[18px]"
            >
              Create a profile
            </Link>
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10">
          <Image
            src="/figma/pages/company-office.png"
            alt="A bright, modern office where a HireLoop hiring team works together"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>
      </section>

      <section
        aria-labelledby="hiring-companies-heading"
        className="mx-auto w-full max-w-[1320px] px-5 pb-20 sm:px-8 lg:px-[60px] lg:pb-28"
      >
        <div className="flex flex-col gap-2 border-t border-white/10 pt-10">
          <h2
            id="hiring-companies-heading"
            className="font-heading text-[28px] font-semibold leading-[1.2] tracking-[-0.6px] text-white sm:text-[32px]"
          >
            Hiring now
          </h2>
          <p className="font-heading text-base leading-[1.6] text-white/60">
            {COMPANIES.length} curated companies with active roles this week.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMPANIES.map((company) => (
            <li key={company.id}>
              <Link
                href={`/jobs?search=${encodeURIComponent(company.name)}`}
                className="group flex h-full flex-col gap-5 rounded-2xl border border-white/10 bg-[#0d0d0f] p-6 transition-colors hover:border-white/25 hover:bg-[#121214]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] font-heading text-[20px] font-semibold text-white/80">
                    {company.name.slice(0, 1)}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate font-heading text-[18px] font-semibold leading-6 text-white">
                      {company.name}
                    </h3>
                    <p className="truncate font-heading text-[13px] leading-5 text-white/50">
                      {company.industry}
                    </p>
                  </div>
                </div>

                <p className="font-heading text-[14px] leading-[1.6] text-white/60">
                  {COMPANY_BLURBS[company.name]}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4 font-heading text-[13px]">
                  <span className="text-white/50">{company.location}</span>
                  <span className="font-medium text-primary">
                    {company.jobs} open roles
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CallToAction />
    </main>
  );
}
