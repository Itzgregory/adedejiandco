import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { SectionLabel } from "../ui/SectionLabel";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { FAQS } from "@/data/faq";

export function FaqSection() {
  const left  = useScrollReveal<HTMLDivElement>(0);
  const right = useScrollReveal<HTMLDivElement>(200);

  return (
    <section id="faq" className="py-10 lg:py-20">
      <div className="container-custom">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">

          {/* Left — headings */}
          <div className="space-y-8 lg:col-span-5">
            <div ref={left} className="animate-on-scroll">
              <SectionLabel>Frequently Asked Questions</SectionLabel>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight text-primary mt-4">
                What you might want to know
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg mt-6">
                We understand you have questions. Here are answers to some of the
                most common concerns our clients share with us.
              </p>
            </div>
          </div>

          {/* Right — accordion */}
          <div className="lg:col-span-7">
            <div ref={right} className="animate-on-scroll">
              <Accordion.Root type="single" collapsible className="w-full">
                {FAQS.map((faq) => (
                  <Accordion.Item
                    key={faq.id}
                    value={faq.id}
                    className="border-b border-border py-2"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="flex w-full items-center justify-between text-left font-serif text-lg font-medium text-primary hover:text-primary/80 transition-colors py-6 [&[data-state=open]>svg]:rotate-180">
                        {faq.question}
                        <ChevronDown
                          size={16}
                          className="shrink-0 transition-transform duration-200 text-muted-foreground"
                        />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="overflow-hidden text-sm text-muted-foreground leading-relaxed data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up pb-6">
                      {faq.answer}
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
