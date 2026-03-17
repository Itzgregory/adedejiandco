
import { STATS } from "@/data/stats";
import { StatItem } from "./StatsItem";


export function StatsBar() {
  return (
    <section className="py-10 bg-primary border-y border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {STATS.map((stat, i) => (
            <StatItem key={stat.label} value={stat.value} label={stat.label} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
