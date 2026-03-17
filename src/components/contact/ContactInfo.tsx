import { useScrollReveal } from "@/hooks/useScrollReveal";
import { SectionLabel } from "../ui/SectionLabel";
import { INFO } from "@/data/contactInfo";



export function ContactInfo() {
  const left = useScrollReveal<HTMLDivElement>(0);

  return (
    <div ref={left} className="animate-on-scroll space-y-10">
      <div>
        <SectionLabel>Our Details</SectionLabel>
        <h2 className="font-serif text-3xl font-semibold text-primary mt-2 mb-6">
          Reach Us Directly
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Whether you have an urgent legal matter or simply want to explore how
          we might help, we'd be glad to hear from you.
        </p>
      </div>

      <div className="space-y-8">
        {INFO.map(({ icon: Icon, label, value, href }) => (
          <div key={label} className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
              <Icon size={20} className="text-accent" />
            </div>
            <div>
              <p className="font-medium text-primary text-sm mb-1">{label}</p>
              {href ? (
                <a 
                  href={href} 
                  className="text-muted-foreground hover:text-primary transition-colors text-sm whitespace-pre-line"
                >
                  {value}
                </a>
              ) : (
                <p className="text-muted-foreground text-sm whitespace-pre-line">{value}</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Map placeholder */}
      <div className="w-full aspect-[4/3] rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground text-sm overflow-hidden">
        <iframe
          title="Office location"
          className="w-full h-full rounded-lg"
          src="https://www.openstreetmap.org/export/embed.html?bbox=3.3,6.4,3.5,6.6&layer=mapnik"
          loading="lazy"
        />
      </div>
    </div>
  );
}