import Image from "next/image";
import Link from "next/link";

const ASSET_BASE = "/figma/landing";

const TRENDING_POSITIONS = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
];

export default function Hero() {
  return (
    <div className="mx-auto w-full max-w-[784px] px-5 pt-[120px] sm:px-8 md:pt-[170px] lg:px-0 lg:pt-[274px]">
      <div className="flex flex-col items-center gap-8">
        <div className="flex items-center">
          <span
            aria-hidden="true"
            className="h-px w-8 shrink-0 bg-white/20 sm:w-16"
          />
          <div className="relative flex shrink-0 items-center justify-center gap-4 overflow-clip rounded-3xl border border-[#a8a8a8]/70 bg-[linear-gradient(180deg,#010102_0%,#474747_169.32%)] px-4 py-3 sm:px-6">
            <Image
              src={`${ASSET_BASE}/icon-gift.svg`}
              alt=""
              width={24}
              height={24}
              className="size-6 shrink-0"
              unoptimized
            />
            <p className="whitespace-nowrap font-eyebrow text-sm uppercase leading-[1.2] text-white sm:text-base lg:text-[20px]">
              <span className="font-bold">50,000+</span>{" "}
              <span className="text-white/50">new jobs this month</span>
            </p>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_0px_6px_6px_rgba(0,0,0,0.1)]"
            />
          </div>
          <span
            aria-hidden="true"
            className="h-px w-8 shrink-0 bg-white/20 sm:w-16"
          />
        </div>

        <div className="flex w-full flex-col items-center gap-4 text-center text-white">
          <h1 className="max-w-full text-balance font-heading text-[40px] font-bold leading-[1.15] tracking-[-1.12px] sm:text-[48px] lg:text-[56px]">
            Find Your Dream Job Today
          </h1>
          <p className="max-w-[784px] font-heading text-base font-normal leading-[1.6] text-white/70 sm:text-[18px] lg:text-[20px]">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center gap-6">
        <form
          role="search"
          aria-label="Find a job"
          className="flex w-full flex-col gap-2 rounded-2xl border border-white/20 bg-[#101010] p-2 sm:flex-row sm:items-center sm:gap-6 sm:py-2 sm:pl-6 sm:pr-2"
        >
          <div className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 sm:px-0 sm:py-0">
            <Image
              src={`${ASSET_BASE}/icon-search.svg`}
              alt=""
              width={24}
              height={24}
              className="size-6 shrink-0"
              unoptimized
            />
            <label htmlFor="hero-job-search" className="sr-only">
              Job title, skill or company
            </label>
            <input
              id="hero-job-search"
              name="query"
              type="search"
              placeholder="Job title, skill or company"
              className="w-full min-w-0 bg-transparent font-body text-[16px] leading-[1.7] text-white placeholder:text-white/70 focus:outline-none"
            />
          </div>

          <span
            aria-hidden="true"
            className="mx-3 h-px shrink-0 bg-white/20 sm:mx-0 sm:h-[23px] sm:w-px"
          />

          <div className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 sm:px-0 sm:py-0">
            <Image
              src={`${ASSET_BASE}/icon-location.svg`}
              alt=""
              width={24}
              height={24}
              className="size-6 shrink-0"
              unoptimized
            />
            <label htmlFor="hero-location-search" className="sr-only">
              Location or Remote
            </label>
            <input
              id="hero-location-search"
              name="location"
              type="search"
              placeholder="Location or Remote"
              className="w-full min-w-0 bg-transparent font-body text-[16px] leading-[1.7] text-white placeholder:text-white/70 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            aria-label="Search jobs"
            className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2.5 rounded-xl bg-primary p-3 text-white transition-colors hover:bg-primary-hover max-sm:mt-1 sm:w-12"
          >
            <Image
              src={`${ASSET_BASE}/icon-search-button.svg`}
              alt=""
              width={24}
              height={24}
              className="size-6"
              unoptimized
            />
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <p className="whitespace-nowrap font-heading text-[16px] font-normal leading-[1.3] text-white/70">
            Trending Position
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {TRENDING_POSITIONS.map((position) => (
              <li key={position}>
                <Link
                  href={`/jobs?search=${encodeURIComponent(position)}`}
                  className="inline-flex items-center justify-center rounded-3xl border border-white/10 bg-[#1a1a1b] px-3 py-1.5 font-heading text-sm leading-[1.5] text-white transition-colors hover:border-white/25 hover:bg-[#242425]"
                >
                  {position}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
