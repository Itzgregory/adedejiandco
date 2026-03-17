import React from "react";
import { Button } from "../ui/Button";
import { SectionLabel } from "../ui/SectionLabel";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import ctaBg from "../../assets/images/cta-bg.png";

export function CtaBanner() {
  const inner = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="py-10 relative overflow-hidden">
      {/* Full-bleed background image */}
      <div className="absolute inset-0">
        <img
          src={ctaBg}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div ref={inner} className="animate-on-scroll flex flex-col justify-center items-center">
            <SectionLabel className="text-xs tracking-[0.3em] block mb-6">
              Take the First Step
            </SectionLabel>
            <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-white mb-8">
              You don't have to face this alone
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-12 leading-relaxed">
              Whether you're considering divorce, concerned about custody, or simply need
              guidance on your options, we're here to listen. Your first consultation is
              confidential and judgement-free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/contact" variant="accent">
                Schedule Consultation
              </Button>
              <Button href="tel:+2348012345678" variant="outline" size="lg">
                Call (234) 801-234-5678
              </Button>
            </div>
            <p className="text-xs text-gray-400 mt-8">
              All consultations are confidential and protected by attorney-client privilege.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
