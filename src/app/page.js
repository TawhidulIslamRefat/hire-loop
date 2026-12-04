import CallToAction from "./_components/cta";
import Features from "./_components/features";
import Hero from "./_components/hero";
import Jobs from "./_components/jobs";
import Pricing from "./_components/pricing";
import StatsShowcase from "./_components/stats-showcase";

export default function Home() {
  return (
    <main id="main-content" className="flex flex-1 flex-col bg-ink">
      <StatsShowcase hero={<Hero />} />
      <Jobs />
      <Features />
      <Pricing />
      <CallToAction />
    </main>
  );
}
