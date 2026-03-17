import React from "react";
import { TopBar } from "../components/layout/TopBar";
import { Hero } from "../components/home/Hero";
import { StatsBar } from "../components/home/StatsBar";
import { IntroSection } from "../components/home/IntroSection";
import { PracticeAreas } from "../components/home/PracticeAreas";
import { FeaturedCases } from "../components/home/FeaturedCases";
import { WhyUs } from "../components/home/WhyUs";
import { Testimonials } from "../components/home/Testimonials";
import { CtaBanner } from "../components/home/CtaBanner";
import { FaqSection } from "../components/home/FaqSection";

export function HomePage() {
  return (
    <>
      <TopBar />
      <Hero />
      <StatsBar />
      <IntroSection />
      <PracticeAreas />
      <FeaturedCases />
      <WhyUs />
      <Testimonials />
      <CtaBanner />
      <FaqSection />
    </>
  );
}
