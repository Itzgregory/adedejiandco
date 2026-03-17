import React from "react";
interface SectionLabelProps {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
}

export function SectionLabel({ children, className = "", light = false }: SectionLabelProps) {
  return (
    <span
      className={`inline-block font-medium text-sm tracking-wider uppercase mb-4 ${
        light ? "text-accent" : "text-accent"
      } ${className}`}
    >
      {children}
    </span>
  );
}
