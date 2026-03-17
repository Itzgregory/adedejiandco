import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";


export function ContactHero() {
  const hero = useScrollReveal<HTMLDivElement>(0);

  return (
    <section className="bg-primary py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="absolute inset-0" 
          style={{ backgroundImage: "repeating-linear-gradient(90deg,hsl(0 0% 100%) 0px,hsl(0 0% 100%) 1px,transparent 1px,transparent 80px)" }} 
        />
      </div>
      <div ref={hero} className="container-custom animate-on-scroll relative z-10">
        <SectionLabel className="text-accent">Get In Touch</SectionLabel>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold text-white mt-4 max-w-3xl leading-tight">
          Contact Us
        </h1>
        <p className="text-gray-300 text-lg mt-6 max-w-2xl leading-relaxed">
          Your first consultation is confidential and obligation-free. We respond
          to every enquiry within one business day.
        </p>
      </div>
    </section>
  );
}