import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";

export function CaseStudiesHero() {
  const hero = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="bg-primary py-20 overflow-hidden relative">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              hsl(0 0% 100%) 0px,
              hsl(0 0% 100%) 1px,
              transparent 1px,
              transparent 80px
            )`,
          }}
        />
      </div>
      <div ref={hero} className="container-custom animate-on-scroll relative z-10">
        <SectionLabel className="text-accent">Our Work</SectionLabel>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mt-4 max-w-3xl leading-tight">
          Case Studies
        </h1>
        <p className="text-gray-300 text-lg mt-6 max-w-2xl leading-relaxed">
          A selection of matters where our counsel made a measurable difference
          for our clients — across industries, jurisdictions and legal challenges.
        </p>
      </div>
    </section>
  );
}