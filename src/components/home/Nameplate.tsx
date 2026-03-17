interface NameplateProps {
  name: string;
  title: string;
  className?: string;
}

export function Nameplate({ name, title, className = "" }: NameplateProps) {
  return (
    <div className={`absolute flex items-end p-8 bottom-0 right-0 bg-primary ${className}`}>
      <div>
        <div className="h-px bg-accent mb-4 w-16" />
        <p className="text-2xl font-serif text-white">{name}</p>
        <p className="text-xs tracking-[0.2em] uppercase text-gray-300 mt-2">
          {title}
        </p>
      </div>
    </div>
  );
}