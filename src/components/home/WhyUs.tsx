import { CircleCheckBig } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import lawAndOrder from "../../assets/images/law-and-order.jpg";
import { WHY_US } from "@/data/whyUs";

export function WhyUs() {
  const left  = useScrollReveal<HTMLDivElement>(0);
  const right = useScrollReveal<HTMLDivElement>(200);

  return (
    <section className="py-10 lg:py-20 bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — image */}
          <div ref={left} className="animate-on-scroll">
            <div className="relative">
              <div className="w-full aspect-[5/4] overflow-hidden relative">
                <img
                  src={lawAndOrder}
                  alt="Law and order"
                  className="w-full absolute h-full object-cover"
                />
              </div>
              <div className="w-[15%] aspect-square absolute -bottom-6 -right-6 border-b-2 border-r-2 border-primary/20 hidden lg:block" />
            </div>
          </div>

          {/* Right — copy */}
          <div ref={right} className="animate-on-scroll">
            <div className="space-y-6">
              <SectionLabel>Why Adedeji &amp; Co.</SectionLabel>
              <h2 className="font-serif text-3xl md:text-4xl font-semibold text-primary">
                A Legacy of Legal Excellence
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                For over three decades, Adedeji &amp; Co. has been at the forefront of
                corporate law, representing Fortune 500 companies, emerging businesses,
                and institutional investors in their most critical legal matters.
              </p>
              <ul className="space-y-4 pt-4">
                {WHY_US.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CircleCheckBig
                      size={20}
                      className="text-accent shrink-0 mt-0.5"
                    />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
