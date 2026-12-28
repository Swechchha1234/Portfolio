"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { downloadResume } from "@/lib/downloadResume";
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
  { id: "community", label: "Q&A" },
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
        scrolled ? "bg-[#060907]/90 shadow-lg shadow-black/50 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <div
        className="h-[2px] origin-left bg-gradient-to-r from-cyber-yellow to-cyber-green transition-transform duration-100"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 sm:px-10">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="font-display text-base font-bold tracking-tight text-white transition-opacity hover:opacity-80"
        >
          Swechchha<span className="text-cyber-yellow">.</span>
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
                  active ? "text-cyber-yellow" : "text-ink-secondary hover:text-white"
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => downloadResume()}
            className="hidden rounded-full bg-cyber-yellow px-5 py-2 text-xs font-bold text-[#060907] transition-all hover:bg-cyber-green lg:inline-flex"
          >
            Download Resume
          </button>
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
        <div className="bg-[#060907]/98 px-6 pb-8 pt-3 backdrop-blur-xl md:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollTo(link.id)}
                className="text-left font-display text-2xl font-semibold text-white hover:text-cyber-yellow"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                downloadResume();
              }}
              className="mt-2 w-fit rounded-full bg-cyber-yellow px-5 py-2.5 text-sm font-bold text-[#060907]"
            >
              Download Resume
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
