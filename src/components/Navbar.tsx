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
    const onScroll = () => setScrolled(window.scrollY > 28);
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
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-[#07070a]/88 shadow-lg shadow-black/40 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div
        className="h-[2px] origin-left bg-gradient-to-r from-amber via-coral to-crimson transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="font-display text-base font-bold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          Swechchha<span className="text-coral">.</span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className={`text-sm font-medium transition-colors ${
                  active ? "text-amber" : "text-ink-secondary hover:text-white"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden rounded-full bg-coral px-5 py-2 text-xs font-semibold text-white shadow-lg shadow-coral/25 transition-all hover:bg-amber hover:text-[#07070a] lg:inline-flex"
          >
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="bg-[#07070a]/98 px-6 pb-8 pt-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-left font-display text-2xl font-semibold text-white hover:text-amber"
              >
                {link.label}
              </button>
            ))}
            <a
              href={PROFILE.resumePath}
              download
              className="mt-2 w-fit rounded-full bg-coral px-5 py-2.5 text-sm font-semibold text-white"
            >
              Download Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
