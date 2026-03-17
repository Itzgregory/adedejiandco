interface BadgeProps {
  school: string;
  year: string;
  className?: string;
}

export function Badge({ school, year, className = "" }: BadgeProps) {
  return (
    <div className={`absolute -top-8 -left-8 bg-accent text-white p-6 ${className}`}>
      <p className="text-xs tracking-[0.2em] uppercase mb-1">{school}</p>
      <p className="text-2xl font-serif">{year}</p>
    </div>
  );
}