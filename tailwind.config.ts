import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans:  ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        background:     "hsl(var(--background))",
        "background-alt":"hsl(var(--background-alt))",
        foreground:     "hsl(var(--foreground))",
        primary: {
          DEFAULT:      "hsl(var(--primary))",
          foreground:   "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT:      "hsl(var(--secondary))",
          foreground:   "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT:      "hsl(var(--accent))",
          foreground:   "hsl(var(--accent-foreground))",
        },
        muted: {
          DEFAULT:      "hsl(var(--muted))",
          foreground:   "hsl(var(--muted-foreground))",
        },
        card: {
          DEFAULT:      "hsl(var(--card))",
          foreground:   "hsl(var(--card-foreground))",
        },
        border:         "hsl(var(--border))",
        input:          "hsl(var(--input))",
        ring:           "hsl(var(--ring))",
        destructive: {
          DEFAULT:      "hsl(var(--destructive))",
          foreground:   "hsl(var(--destructive-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to:   { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to:   { height: "0" },
        },
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up":   "accordion-up 0.2s ease-out",
        "fade-in-up":     "fadeInUp 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
} satisfies Config;
