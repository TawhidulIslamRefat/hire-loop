import Link from "next/link";

export default function ComingSoon({ title, description }) {
  return (
    <main
      id="main-content"
      className="flex flex-1 items-center bg-ink px-5 pb-24 pt-[136px] text-white sm:px-8 md:pt-[180px] lg:pt-[230px]"
    >
      <div className="mx-auto flex w-full max-w-[640px] flex-col items-center text-center">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
          <p className="font-eyebrow text-sm uppercase leading-[1.2] text-white/80 sm:text-base">
            Coming soon
          </p>
          <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
        </div>

        <h1 className="mt-4 font-heading text-[36px] font-semibold leading-[1.15] tracking-[-0.9px] sm:text-[44px]">
          {title}
        </h1>
        <p className="mt-4 font-heading text-base font-normal leading-[1.7] text-white/60 sm:text-[18px]">
          {description}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/jobs"
            className="inline-flex h-12 items-center justify-center rounded-xl bg-primary px-6 font-ui text-[15px] font-medium text-white shadow-[inset_0px_2px_8px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-primary-hover"
          >
            Browse jobs
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-xl border border-white/15 px-6 font-ui text-[15px] font-medium text-white transition-colors hover:bg-white/5"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
