import { useScrollReveal } from "../../hooks/useScrollReveal";
import { Button } from "../ui/Button";
import { SectionLabel } from "../ui/SectionLabel";
import heroImage from "../../assets/images/hero-image.jpg";

export function Hero() {
  const col1 = useScrollReveal<HTMLDivElement>(0);
  const col2 = useScrollReveal<HTMLDivElement>(400);

  return (
    <section className="relative min-h-[90vh] flex items-center bg-background py-10 lg:py-20">
      {/* Vertical grid lines — primary color at 10% opacity */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              hsl(var(--primary)) 0px,
              hsl(var(--primary)) 1px,
              transparent 1px,
              transparent 80px
            )`,
          }}
        />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Left — copy */}
          <div ref={col1} className="animate-on-scroll space-y-8">
            <SectionLabel>Corporate Law Excellence</SectionLabel>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-primary">
              Strategic Counsel for Complex Business Challenges
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Adedeji &amp; Co. provides sophisticated legal guidance to corporations
              and business leaders navigating today's most demanding legal landscapes.
              Our attorneys bring decades of experience to every engagement.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="/practice" variant="primary" size="lg">
                Our Practice Areas
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Schedule a Consultation
              </Button>
            </div>
          </div>

          {/* Right — image */}
          <div ref={col2} className="animate-on-scroll relative">
            <div className="w-full aspect-[5/4] overflow-hidden relative">
              <img
                src={heroImage}
                alt="Justice sculpture"
                className="absolute w-full h-full object-cover"
              />
            </div>
            {/* Decorative corner — exact from source: border-b-2 border-r-2 15% size */}
            <div className="w-[15%] aspect-square absolute -bottom-6 -right-6 border-b-2 border-r-2 border-primary/20 hidden lg:block" />
          </div>
        </div>
      </div>

      {/* Bottom fade into background-alt */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-alt to-transparent" />
    </section>
  );
}
