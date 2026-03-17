import { Link } from "@tanstack/react-router";
import { SectionLabel } from "../ui/SectionLabel";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { AreaCard } from "./PracticeAreaCard";


export function PracticeAreas() {
  const heading = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="py-10 lg:py-20 bg-background-alt">
      <div className="container-custom">
        <div ref={heading} className="animate-on-scroll text-center mb-16">
          <SectionLabel>Area Of Practice</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary">
            How Can We Help You
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRACTICE_AREAS.map((area, i) => (
            <AreaCard key={area.id} area={area} delay={i * 100} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/practice"
            className="inline-flex items-center gap-2 text-primary font-medium link-underline"
          >
            View All Practice Areas
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
