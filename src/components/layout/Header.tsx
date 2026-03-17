import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/Button";
import { NAV_LINKS } from "@/data/navLink";


export function Header() {
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const router = useRouterState();
  const currentPath = router.location.pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-background/95 border-b border-border transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      } lg:top-[44px] backdrop-blur-sm`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span className="font-serif text-xl md:text-2xl font-semibold text-primary tracking-tight">
              Adedeji &amp; Co.
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`link-underline text-sm font-medium transition-colors ${
                  currentPath === to
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Button href="/contact" variant="accent">
              Schedule Consultation
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <X size={24} className="text-primary" />
            ) : (
              <Menu size={24} className="text-primary" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container-custom py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)} // 👈 Close menu when link clicked
                className={`py-3 px-2 text-sm font-medium border-b border-border/50 transition-colors ${
                  currentPath === to
                    ? "text-primary"
                    : "text-muted-foreground hover:text-primary"
                }`}
              >
                {label}
              </Link>
            ))}
            <div className="pt-4">
              <Button 
                href="/contact" 
                variant="accent" 
                className="w-full"
                onClick={() => setMenuOpen(false)} // 👈 Also close for CTA button
              >
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}