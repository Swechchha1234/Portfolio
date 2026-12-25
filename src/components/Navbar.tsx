"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
}

const NAV_LINKS: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certs" },
];

export function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-charcoal/10 bg-cream/88 shadow-[0_6px_24px_-18px_rgba(52,43,41,0.28)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      {/* Subtle scroll progress thread */}
      <div
        className="h-[2px] origin-left bg-gradient-to-r from-terracotta via-amber to-peach transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-full"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-charcoal font-serif text-sm font-semibold text-cream transition-transform duration-300 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:flex sm:flex-col">
            <span className="text-sm font-semibold tracking-tight text-charcoal">
              {PROFILE.name}
            </span>
            <span className="flex items-center gap-1.5 text-[11px] font-medium text-charcoal-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-terracotta animate-pulse" />
              Open to work &amp; freelance
            </span>
          </span>
        </button>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "bg-peach/45 text-charcoal"
                    : "text-charcoal-soft hover:bg-sand/60 hover:text-charcoal"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden items-center gap-1.5 rounded-full border border-charcoal/15 bg-cream/80 px-3.5 py-2 text-xs font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta lg:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-full bg-terracotta px-4 py-2 text-xs font-semibold text-cream shadow-sm transition-all duration-200 hover:bg-terracotta-dark hover:shadow-md sm:px-5 sm:text-sm"
          >
            Hire Me
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/15 bg-cream/90 text-charcoal md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-charcoal/10 bg-cream/98 px-5 pb-6 pt-3 shadow-lg backdrop-blur-md md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? "bg-peach/50 text-charcoal"
                    : "text-charcoal-soft hover:bg-ivory"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-3 flex gap-2 border-t border-charcoal/10 pt-3">
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-charcoal/15 px-4 py-2.5 text-sm font-semibold text-charcoal"
              >
                <Download className="h-4 w-4" />
                Resume
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="flex-1 rounded-full bg-terracotta px-4 py-2.5 text-sm font-semibold text-cream"
              >
                Hire Me
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
