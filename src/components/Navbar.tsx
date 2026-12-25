"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
}

const NAV_LINKS: { id: SectionId; label: string; dot: string }[] = [
  { id: "about", label: "About", dot: "bg-red-accent" },
  { id: "skills", label: "Skills", dot: "bg-blue-accent" },
  { id: "experience", label: "Experience", dot: "bg-green-accent" },
  { id: "projects", label: "Projects", dot: "bg-red-accent" },
  { id: "education", label: "Education", dot: "bg-blue-accent" },
  { id: "contact", label: "Contact", dot: "bg-green-accent" },
];

export function Navbar({ activeSection, scrollProgress }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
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
        scrolled ? "bg-[#050505]/75 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      {/* Spectrum scroll progress thread */}
      <div
        className="h-[2px] origin-left bg-gradient-to-r from-red-accent via-blue-accent to-green-accent transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="font-display text-sm font-bold tracking-[0.12em] uppercase text-ink transition-opacity hover:opacity-80"
        >
          Swechchha<span className="text-red-accent">.</span>
          <span className="text-blue-accent">s</span>
          <span className="text-green-accent">ahu</span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`group flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-white" : "text-ink-muted hover:text-white"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-opacity ${link.dot} ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                />
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-green-accent transition-opacity hover:opacity-75 lg:inline"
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
        <div className="bg-[#050505]/95 px-6 pb-8 pt-2 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="flex items-center gap-3 text-left font-display text-2xl font-semibold text-ink hover:text-red-accent"
              >
                <span className={`h-2 w-2 rounded-full ${link.dot}`} />
                {link.label}
              </button>
            ))}
            <a
              href={PROFILE.resumePath}
              download
              className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-green-accent"
            >
              Download Resume ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
