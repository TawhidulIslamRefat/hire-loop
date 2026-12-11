import Image from "next/image";

import SectionHeading from "./section-heading";

const ASSET_BASE = "/figma/landing";

const FEATURES = [
  {
    title: "Smart Search",
    description: "Find your ideal job with advanced filters.",
    icon: `${ASSET_BASE}/icon-smart-search.svg`,
  },
  {
    title: "Salary Insights",
    description: "Get real salary data to negotiate confidently.",
    icon: `${ASSET_BASE}/icon-salary-insights.svg`,
  },
  {
    title: "Top Companies",
    description: "Apply to vetted companies that are hiring.",
    icon: `${ASSET_BASE}/icon-top-companies.svg`,
  },
  {
    title: "Saved Jobs",
    description: "Manage apps & favorites on your dashboard.",
    icon: `${ASSET_BASE}/icon-saved-jobs.svg`,
  },
  {
    title: "One-Click Apply",
    description: "Simplify your job applications for an easier process!",
    icon: `${ASSET_BASE}/icon-one-click.svg`,
  },
  {
    title: "Resume Builder",
    description: "Create professional resumes with modern templates.",
    icon: `${ASSET_BASE}/icon-resume.svg`,
  },
  {
    title: "Skill-Based Matching",
    description: "Discover jobs that match your skills and experience.",
    icon: `${ASSET_BASE}/icon-skills.svg`,
  },
  {
    title: "Career Growth Resources",
    description: "Boost your career with quick interview tips.",
    icon: `${ASSET_BASE}/icon-growth.svg`,
  },
];

export default function Features() {
  return (
    <section
      aria-labelledby="features-heading"
      className="w-full bg-[#151516] px-5 py-[72px] text-white sm:px-8 md:px-10 lg:px-[60px] lg:py-[120px]"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-col items-center">
        <SectionHeading
          id="features-heading"
          eyebrow="features job"
          title="Everything you need to succeed"
        />

        <ul className="mt-12 grid w-full grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-y-12">
          {FEATURES.map((feature) => (
            <li key={feature.title} className="flex items-center gap-6 lg:h-[85px]">
              <div className="flex size-20 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[linear-gradient(180deg,#010102_12.226%,#313131_177.27%)] p-6">
                <Image
                  src={feature.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8"
                  unoptimized
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <h3 className="font-label text-[18px] font-medium leading-[1.4] text-white">
                  {feature.title}
                </h3>
                <p className="font-label text-[15px] font-normal leading-[1.65] text-white/70 lg:text-[16px]">
                  {feature.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
