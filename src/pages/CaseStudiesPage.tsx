import { CaseStudiesCTA } from "@/components/case-study/CaseStudiesCTA";
import { CaseStudiesGrid } from "@/components/case-study/CaseStudiesGrid";
import { CaseStudiesHero } from "@/components/case-study/CaseStudiesHero";

export function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />
      <CaseStudiesGrid />
      <CaseStudiesCTA />
    </>
  );
}