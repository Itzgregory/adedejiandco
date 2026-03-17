import { PRACTICE_AREAS } from "@/data/practiceAreas";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";

export function PracticeCard({
  area,
  delay,
  isOpen,
  onToggle,
}: {
  area: typeof PRACTICE_AREAS[number];
  delay: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  const Icon = Icons[area.icon as keyof typeof Icons] as LucideIcon | undefined;

  if (!Icon) {
    console.warn(`Icon "${area.icon}" not found`);
    return null;
  }

  return (
    <div ref={ref} className="animate-on-scroll">
      <div
        onClick={onToggle}
        className={`group bg-card p-8 rounded-lg border cursor-pointer transition-all duration-300 ${
          isOpen
            ? "shadow-lg border-accent/30"
            : "border-border hover:shadow-md hover:-translate-y-1"
        }`}
      >
        <div className="flex items-start gap-6">
          {/* Icon */}
          <div className="w-14 h-14 flex items-center justify-center rounded-lg bg-primary/5 group-hover:bg-accent/10 transition-colors shrink-0">
            <Icon
              size={28}
              strokeWidth={2}
              className="text-primary group-hover:text-accent transition-colors"
            />
          </div>

          {/* Text */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-xl font-semibold text-primary">
                {area.title}
              </h3>
              <span
                className={`text-accent text-xl leading-none transition-transform duration-300 shrink-0 ml-4 ${
                  isOpen ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </div>

            <p className="text-muted-foreground text-sm leading-relaxed">{area.summary}</p>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isOpen ? "max-h-40 mt-4 pt-4 border-t border-border" : "max-h-0"
              }`}
            >
              <p className="text-foreground text-sm leading-relaxed">{area.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}