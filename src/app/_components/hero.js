import Image from "next/image";

import Globe from "../../images/globe.png";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate w-full overflow-hidden bg-background text-foreground"
    >
      {/* Decorative background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-[-45%] h-[90%] w-[130%] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute left-1/2 top-[-30%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-[#dc02ce]/20 blur-[140px]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] [container-type:inline-size]">
        <div className="relative flex min-h-[52cqw] flex-col items-center justify-center gap-[3.3333cqw] px-[4.1667cqw] pb-[5cqw] pt-[10cqw] text-center">
          <h1
            id="hero-heading"
            data-node-id="12022:10571"
            className="w-full max-w-full font-heading text-[clamp(2.25rem,5.5556cqw,4.5rem)] font-medium leading-[1.15] tracking-[-2px] text-white"
          >
            Find your next{" "}
            <span className="bg-gradient-to-r from-[#5c53fe] via-[#756efa] to-[#dc02ce] bg-clip-text text-transparent">
              dream job
            </span>
          </h1>

          <p className="max-w-[41.6667cqw] font-label text-[clamp(1rem,1.6667cqw,1.25rem)] font-normal leading-[1.65] text-white/70">
            Discover roles at companies that match your ambition — powered by
            HireLoop.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-[1.6667cqw]">
            <a
              href="/get-started"
              className="inline-flex h-[46px] w-[132px] items-center justify-center rounded-[10px] bg-[#5c53fe] font-heading text-[16px] font-semibold text-white transition-colors hover:bg-[#6d65ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c53fe] md:h-[52px] md:w-[144px] lg:h-[58px] lg:w-[153px] lg:text-[18px]"
            >
              Get Started
            </a>
            <a
              href="/jobs"
              className="inline-flex h-[46px] w-[132px] items-center justify-center rounded-[10px] border border-white/15 bg-white/5 font-heading text-[16px] font-semibold text-white transition-colors hover:border-white/30 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5c53fe] md:h-[52px] md:w-[144px] lg:h-[58px] lg:w-[153px] lg:text-[18px]"
            >
              Browse Jobs
            </a>
          </div>

          <div className="relative mt-[3.3333cqw] h-[18cqw] w-full max-w-[54cqw]">
            <Image
              src={Globe}
              alt=""
              fill
              priority
              sizes="(max-width: 1440px) 100vw, 800px"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
