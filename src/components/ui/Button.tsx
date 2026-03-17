import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "outline-white" | "accent";
type Size    = "default" | "sm" | "lg";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-primary hover:bg-primary/90 text-primary-foreground font-medium",
  outline:
    "border border-primary text-primary bg-background hover:bg-primary hover:text-primary-foreground font-medium",
  "outline-white":
    "border border-white text-white bg-transparent hover:bg-white hover:text-primary font-medium",
  accent:
    "bg-accent hover:bg-accent/90 text-accent-foreground font-medium",
};

const sizeClasses: Record<Size, string> = {
  sm:      "h-9 px-4 text-sm rounded-md",
  default: "h-10 px-4 py-2 text-sm rounded-md",
  lg:      "h-11 px-8 text-sm rounded-md",
};

export function Button({
  children,
  variant = "primary",
  size = "default",
  href,
  onClick,
  className = "",
  type = "button",
  disabled,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 whitespace-nowrap ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (href) {
    // External link
    if (href.startsWith("http") || href.startsWith("mailto") || href.startsWith("tel")) {
      return <a href={href} className={classes}>{children}</a>;
    }
    return (
      <Link to={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
