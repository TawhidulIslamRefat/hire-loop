import CallToAction from "../_components/cta";
import Pricing from "../_components/pricing";

export const metadata = {
  title: "Pricing — HireLoop",
  description:
    "Simple, transparent pricing for job seekers. Start free, then upgrade for unlimited applications, salary insights and recruiter messaging.",
};

export default function PricingPage() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ink">
      <section className="mx-auto w-full max-w-[900px] px-5 pb-6 pt-[136px] text-center text-white sm:px-8 md:pt-[170px] lg:pb-10 lg:pt-[210px]">
        <div className="flex items-center justify-center gap-4">
          <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
          <p className="font-eyebrow text-sm uppercase leading-[1.2] text-white/80 sm:text-base lg:text-[20px]">
            Pricing
          </p>
          <span aria-hidden="true" className="size-2 shrink-0 bg-primary" />
        </div>

        <h1 className="mt-4 font-heading text-[38px] font-semibold leading-[1.15] tracking-[-1.1px] sm:text-[48px] lg:text-[56px]">
          Plans that scale with your ambition
        </h1>
        <p className="mx-auto mt-4 max-w-[640px] font-heading text-base font-normal leading-[1.6] text-white/70 sm:text-[18px] lg:text-[20px]">
          Start free and upgrade when you are ready. Every paid plan unlocks
          deeper market insight, priority matching and unlimited applications.
        </p>
      </section>

      <Pricing heading={false} />
      <CallToAction />
    </main>
  );
}
