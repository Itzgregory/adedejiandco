import { useScrollReveal } from "@/hooks/useScrollReveal";

export function MilestoneItem({
  year, title, body, side, delay,
}: {
  year: string; title: string; body: string;
  side: "left" | "right"; delay: number;
}) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  const isRight = side === "right";

  return (
    <div ref={ref} className="animate-on-scroll">
      {/* Mobile: always left-aligned. Desktop: alternating */}
      <div className={`relative flex items-start gap-8 mb-12 ${isRight ? "md:flex-row-reverse" : ""}`}>
        {/* Text block */}
        <div
          className={`flex-1 ml-16 md:ml-0 ${
            isRight
              ? "md:text-right md:pr-12"
              : "md:pl-12"
          }`}
        >
          <span className="text-accent font-semibold">{year}</span>
          <h3 className="font-serif text-xl font-semibold text-primary mt-1 mb-2">{title}</h3>
          <p className="text-muted-foreground">{body}</p>
        </div>

        {/* Centre dot on the spine */}
        <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 mt-1 border-4 border-background-alt" />

        {/* Spacer for opposite side on desktop */}
        <div className="hidden md:block flex-1" />
      </div>
    </div>
  );
}

