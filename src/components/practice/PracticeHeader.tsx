import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";

export function PracticeHeader() {
  const intro = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="py-10 lg:py-20 bg-background-alt">
      <div className="container-custom">
        <div ref={intro} className="animate-on-scroll max-w-3xl">
          <SectionLabel>Our Services</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold text-primary mb-6">
            Our Expertise
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Adedeji &amp; Co. offers comprehensive legal services across a broad range
            of practice areas. Our attorneys bring deep expertise and a collaborative
            approach to every matter we handle.
          </p>
        </div>
      </div>
    </section>
  );
}