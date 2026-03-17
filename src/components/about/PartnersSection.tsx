import { PARTNERS } from "@/data/partners";
import { PartnerCard } from "@/components/about/PartnerCard";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";

export function PartnersSection() {
  const ptHeading = useScrollReveal<HTMLDivElement>(0);
  const ptFooter = useScrollReveal<HTMLDivElement>(500);

  return (
    <section className="py-10 lg:py-20 bg-background">
      <div className="container-custom">
        <div ref={ptHeading} className="animate-on-scroll text-center mb-16">
          <SectionLabel>Leadership</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary">
            Our Partners
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PARTNERS.map((p, i) => (
            <PartnerCard key={p.name} {...p} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}