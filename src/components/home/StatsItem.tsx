import { useScrollReveal } from "../../hooks/useScrollReveal";

export function StatItem({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref = useScrollReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className="animate-on-scroll text-center">
      <p className="text-4xl md:text-5xl lg:text-6xl font-serif text-card mb-3">
        <span>{value}</span>
      </p>
      <p className="text-xs tracking-[0.15em] uppercase text-gray-200 font-sans pt-0.5">
        {label}
      </p>
    </div>
  );
}