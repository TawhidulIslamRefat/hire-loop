import Hero from "./_components/hero";
import StatsShowcase from "./_components/stats-showcase";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <Hero />
      <StatsShowcase />
    </main>
  );
}
