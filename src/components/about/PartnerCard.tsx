import { useScrollReveal } from "@/hooks/useScrollReveal";

export function PartnerCard({
  name, role, image, delay,
}: {
  name: string; role: string; image: string; delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className="animate-on-scroll">
      <div className="text-center group">
        <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-accent/20 group-hover:to-accent/5 transition-all duration-300 overflow-hidden">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
        <h3 className="font-serif text-lg font-semibold text-primary mb-1">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
      </div>
    </div>
  );
}