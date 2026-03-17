
import { useScrollReveal } from "@/hooks/useScrollReveal";
import lawSculpture from "@/assets/images/law-sculpture.jpg";
import { SectionLabel } from "../ui/SectionLabel";

export function AboutHero() {
  const storyLeft = useScrollReveal<HTMLDivElement>(0);
  const storyRight = useScrollReveal<HTMLDivElement>(200);

  return (
    <section className="py-10 lg:py-20 bg-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Copy */}
          <div ref={storyLeft} className="animate-on-scroll">
            <div className="space-y-6">
              <SectionLabel>Our Story</SectionLabel>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-primary">
                A Tradition of Excellence
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded in 1988, Adedeji &amp; Co. has grown from a boutique practice
                into one of Nigeria's most respected corporate law firms. Our success
                is built on an unwavering commitment to our clients and a culture of
                collaboration and integrity.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we represent Fortune 500 companies, private equity firms, and
                emerging businesses in their most complex legal matters. Our attorneys
                are recognised leaders in their fields, bringing both deep expertise
                and practical business judgement to every engagement.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We believe great legal counsel goes beyond technical expertise. It
                requires understanding our clients' businesses, industries, and
                strategic objectives. This philosophy has guided our practice for
                over three decades.
              </p>
            </div>
          </div>

          {/* Image */}
          <div ref={storyRight} className="animate-on-scroll">
            <div className="relative">
              <div className="w-full aspect-[5/4] overflow-hidden relative">
                <img
                  src={lawSculpture}
                  alt="Law sculpture inside a library"
                  className="w-full absolute h-full object-cover"
                />
              </div>
              {/* Decorative corner — exact from source */}
              <div className="w-[15%] aspect-square absolute -bottom-6 -right-6 border-b-2 border-r-2 border-primary/20 hidden lg:block" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}