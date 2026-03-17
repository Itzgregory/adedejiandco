import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Area = typeof PRACTICE_AREAS[number];

export function AreaCard({ area, delay }: { area: Area; delay: number }) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  const Icon = Icons[area.icon as keyof typeof Icons] as LucideIcon | undefined;

  if (!Icon) {
    console.warn(`Icon "${area.icon}" not found`);
    return null;
  }

  return (
    <div ref={ref} className="animate-on-scroll">
      <div className="group bg-card p-8 rounded-lg border border-border card-hover cursor-pointer h-full">
        <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-primary/5 group-hover:bg-accent/10 transition-colors mb-6">
          <Icon
            size={40}
            strokeWidth={1}
            className="text-primary group-hover:text-accent transition-colors"
          />
        </div>
        <h3 className="font-serif text-xl font-semibold text-primary mb-3">
          {area.title}
        </h3>
        <p className="text-muted-foreground leading-relaxed">{area.summary}</p>
      </div>
    </div>
  );
}