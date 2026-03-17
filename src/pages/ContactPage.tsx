import { SectionLabel } from "../components/ui/SectionLabel";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactForm } from "@/components/contact/ContactForm";
import { useContactForm } from "@/hooks/useContactForm";

export function ContactPage() {
  const { 
    form, 
    status, 
    handleChange, 
    handleSubmit, 
    handleReset,
    isError 
  } = useContactForm();

  const right = useScrollReveal<HTMLDivElement>(200);

  return (
    <>
      <ContactHero />
      
      <section className="py-20 bg-background">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-20">
            <ContactInfo />
            <div ref={right} className="animate-on-scroll">
              <SectionLabel>Send a Message</SectionLabel>
              <h2 className="font-serif text-3xl font-semibold text-primary mt-2 mb-8">
                Schedule a Consultation
              </h2>
              
              <ContactForm
                form={form}
                status={status}
                onChange={handleChange}
                onSubmit={handleSubmit}
                onReset={handleReset}
              />

              {isError && (
                <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600">
                    Something went wrong. Please try again or contact us directly.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}