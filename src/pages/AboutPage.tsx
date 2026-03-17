
import { AboutHero } from "@/components/about/AboutHero";
import { StatsBar } from "../components/home/StatsBar";
import { Testimonials } from "../components/home/Testimonials";
import { MilestonesSection } from "@/components/about/MilestonesSection";
import { PartnersSection } from "@/components/about/PartnersSection";

export function AboutPage() {
  return (
    <>
      <AboutHero />
      <MilestonesSection />
      <StatsBar />
      <PartnersSection />
      <Testimonials />
    </>
  );
}