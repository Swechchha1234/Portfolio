"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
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
  { id: "contact", label: "Contact" },
];

export function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled ? "bg-[#060607]/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className="h-[1.5px] origin-left bg-accent transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="font-display text-sm font-semibold tracking-[0.06em] text-ink transition-opacity hover:opacity-75"
        >
          Swechchha Sahu<span className="text-accent">.</span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {active && <span className="mr-1.5 inline-block h-1 w-1 rounded-full bg-accent align-middle" />}
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:text-accent lg:inline"
          >
            Resume ↗
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="text-ink md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-[#060607]/96 px-6 pb-8 pt-2 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-left font-display text-2xl font-medium text-ink hover:text-accent"
              >
                {link.label}
              </button>
            ))}
            <a
              href={PROFILE.resumePath}
              download
              className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-accent"
            >
              Download Resume ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
