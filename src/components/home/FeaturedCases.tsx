import { Link } from "@tanstack/react-router";
import { CASE_STUDIES } from "../../data/caseStudies";
import { SectionLabel } from "../ui/SectionLabel";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { CaseCard } from "../case-study/CaseCard";


export function FeaturedCases() {
  const heading = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="py-10 lg:py-20 bg-primary text-gray-300">
      <div className="container-custom">
        <div ref={heading} className="animate-on-scroll text-center mb-16">
          <SectionLabel>Featured Case Studies</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-white">
            Here Our Best Work
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((cs, i) => (
            <CaseCard key={cs.id} cs={cs} delay={i * 100}  href={`/case-studies`} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 text-white font-medium link-underline"
          >
            View All Case Studies <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
