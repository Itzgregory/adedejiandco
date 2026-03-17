import { CaseCard } from "@/components/case-study/CaseCard";
import { CASE_STUDIES } from "@/data/caseStudies";

export function CaseStudiesGrid() {
  return (
    <section className="py-20 bg-primary text-gray-300">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CASE_STUDIES.map((cs, i) => (
            <CaseCard key={cs.id} cs={cs} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}