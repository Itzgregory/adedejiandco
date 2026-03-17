import { Button } from "../ui/Button";

export function CaseStudiesCTA() {
  return (
    <section className="py-16 bg-background">
      <div className="container-custom text-center">
        <h2 className="font-serif text-3xl text-primary mb-4">
          Ready to add your success story?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
          Contact us to discuss your legal matter in complete confidence.
        </p>
        <Button href="/contact" variant="primary" size="lg">
          Schedule a Consultation
        </Button>
      </div>
    </section>
  );
}