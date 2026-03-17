import { MILESTONES } from "@/data/mileStones";
import { MilestoneItem } from "@/components/about/MilestoneItem";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";

export function MilestonesSection() {
  const tlHeading = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="py-10 lg:py-20 bg-background-alt">
      <div className="container-custom">
        <div ref={tlHeading} className="animate-on-scroll text-center mb-16">
          <SectionLabel>Our Journey</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary">
            Key Milestones
          </h2>
        </div>

        {/* Spine + items */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical spine line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          {MILESTONES.map((m, i) => (
            <MilestoneItem key={m.year} {...m} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}