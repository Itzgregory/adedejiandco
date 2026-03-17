import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";
import headLawyer from "../../assets/images/head-lawyer.jpg";

export function IntroSection() {
  const left  = useScrollReveal<HTMLDivElement>(0);
  const right = useScrollReveal<HTMLDivElement>(200);

  return (
    <section id="IntroSection" className="py-20 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — copy */}
          <div ref={left} className="animate-on-scroll">
            <SectionLabel className="text-xs tracking-[0.3em] block mb-6">
              About the Firm
            </SectionLabel>
            <h2 className="heading-display text-4xl md:text-5xl lg:text-6xl text-primary mb-8">
              A Legacy of Excellence
            </h2>
            <div className="space-y-6 text-muted-foreground">
              <p>
                For over three decades, Adedeji &amp; Co. has served as trusted counsel
                to the world's most discerning clients. Our practice is built on the
                principles of discretion, precision, and unwavering commitment to results.
              </p>
              <p>
                We represent Fortune 500 corporations, private equity funds, and
                distinguished individuals who demand nothing less than exceptional
                legal representation. Our attorneys bring expertise cultivated at the
                highest levels of practice.
              </p>
              <p>
                Every engagement receives the focused attention of senior partners who
                understand that in matters of business and law, excellence is not
                optional — it is expected.
              </p>
            </div>
          </div>

          {/* Right — image with nameplate + badge */}
          <div ref={right} className="animate-on-scroll">
            <div className="relative">
              {/* Decorative border frame offset behind image */}
              <div className="absolute -top-6 -right-6 w-full h-full border border-primary/20" />

              <div className="relative bg-secondary aspect-square overflow-hidden">
                {/* Nameplate overlay — bottom-right */}
                <div className="absolute flex items-end p-8 bottom-0 right-0 bg-primary">
                  <div>
                    {/* Animated line — width starts 0 on mount */}
                    <div className="h-px bg-accent mb-4 w-16" />
                    <p className="text-2xl font-serif text-white">Emeka Adedeji</p>
                    <p className="text-xs tracking-[0.2em] uppercase text-gray-300 mt-2">
                      Managing Partner
                    </p>
                  </div>
                </div>
                <img
                  src={headLawyer}
                  alt="Emeka Adedeji — Managing Partner"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Harvard badge — absolute top-left, offset */}
              <div className="absolute -top-8 -left-8 bg-accent text-white p-6">
                <p className="text-xs tracking-[0.2em] uppercase mb-1">Nigerian Law School</p>
                <p className="text-2xl font-serif">Class of '92</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
