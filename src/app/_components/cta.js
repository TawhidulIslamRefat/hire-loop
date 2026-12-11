import Image from "next/image";
import Link from "next/link";

import Footer from "./footer";

const ASSET_BASE = "/figma/landing";

export default function CallToAction() {
  return (
    <div className="relative isolate mt-[18px] overflow-hidden bg-ink">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 aspect-[1440/964] w-full overflow-hidden"
      >
        <Image
          src={`${ASSET_BASE}/cta-glow.png`}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-top"
          unoptimized
        />

        <div className="absolute inset-0 opacity-50">
          <div className="absolute inset-[0.1%_-3.69%_-11.6%_-3.68%]">
            <Image
              src={`${ASSET_BASE}/cta-lines.svg`}
              alt=""
              fill
              sizes="100vw"
              className="object-fill"
              unoptimized
            />
          </div>
          <div className="absolute inset-[17.77%_0_-4.69%_0] bg-[linear-gradient(180deg,rgba(6,4,11,0)_0%,#000000_48.539%)]" />
        </div>
      </div>

      <section
        aria-labelledby="cta-heading"
        className="relative z-10 mx-auto flex w-full max-w-[792px] flex-col items-center px-5 pb-[60px] pt-[100px] text-center text-white sm:px-8 md:pt-[130px] lg:px-0 lg:pb-[118px] lg:pt-[153px]"
      >
        <div className="flex w-full flex-col items-center gap-4">
          <h2
            id="cta-heading"
            className="font-display text-[38px] font-medium leading-[1.2] tracking-[-1.5px] sm:text-[48px] lg:text-[64px]"
          >
            Your next role is
            <br />
            already looking for you
          </h2>
          <p className="font-heading text-base font-normal leading-[1.6] text-white/70 sm:text-[18px] lg:text-[20px]">
            Build a profile in three minutes. The matches start arriving
            tomorrow morning.
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-center">
          <Link
            href="/get-started"
            className="inline-flex h-[58px] items-center justify-center rounded-xl border border-[#090a15]/10 bg-white px-6 py-4 font-heading text-base font-semibold leading-[1.45] text-[#0b0b14] shadow-[inset_0px_3px_10px_0px_rgba(255,255,255,0.2)] transition-colors hover:bg-white/90 lg:text-[18px]"
          >
            Create a free account
          </Link>
          <Link
            href="/pricing"
            className="inline-flex h-[58px] items-center justify-center rounded-xl border border-[#d7d7d7]/30 bg-[#0e0b16] px-6 py-4 font-heading text-base font-medium leading-[1.45] text-white transition-colors hover:bg-[#17111f] lg:text-[18px]"
          >
            View pricing
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
