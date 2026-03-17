import React from "react";
import { Link } from "@tanstack/react-router";

const QUICK_LINKS = [
  { label: "Home",          to: "/"             },
  { label: "Practice",      to: "/practice"     },
  { label: "Case Studies",  to: "/case-studies" },
  { label: "About Us",      to: "/about"        },
  { label: "Contact",       to: "/contact"      },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand col — spans 2 */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-2xl font-semibold text-primary-foreground mb-4">
              Adedeji &amp; Co.
            </h3>
            <p className="text-primary-foreground/70 max-w-md leading-relaxed">
              A premier corporate law firm providing strategic counsel to businesses
              navigating complex legal challenges. Our commitment to excellence has
              guided our practice for over three decades.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">Contact</h4>
            <ul className="space-y-3 text-primary-foreground/70">
              <li>123, Adedeji House, 23rd Floor</li>
              <li>Lagos, Nigeria</li>
              <li className="pt-2">
                <a
                  href="tel:+2348012345678"
                  className="hover:text-primary-foreground transition-colors"
                >
                  (234) 801-234-5678
                </a>
              </li>
              <li>
                <a
                  href="mailto:contact@adedejiandco.com"
                  className="hover:text-primary-foreground transition-colors"
                >
                  contact@adedejiandco.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Adedeji &amp; Co. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
              <span>Member: Nigerian Bar Association</span>
              <span className="hidden sm:inline">•</span>
              <span>Lagos State Bar Association</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
