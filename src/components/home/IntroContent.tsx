import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";

export function IntroContent() {
  const left = useScrollReveal<HTMLDivElement>(0);

  return (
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
  );
}