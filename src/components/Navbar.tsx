"use client";

import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface NavbarProps {
  activeSection: SectionId;
  scrollProgress: number;
}

const NAV_LINKS: { id: SectionId; code: string; label: string }[] = [
  { id: "about", code: "01", label: "About" },
  { id: "skills", code: "02", label: "Skills" },
  { id: "experience", code: "03", label: "Experience" },
  { id: "projects", code: "04", label: "Projects" },
  { id: "education", code: "05", label: "Education" },
  { id: "certifications", code: "06", label: "Certs" },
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
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/[0.08] bg-[#0a0909]/82 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Razor-thin ember scroll progress line */}
      <div
        className="h-[2px] origin-left bg-gradient-to-r from-terracotta via-ember to-ember-bright transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        {/* Brand */}
        <button
          type="button"
          onClick={() => scrollToSection("hero")}
          className="group flex items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ember rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-ember/40 bg-ember/12 font-display text-sm font-bold tracking-tight text-cream transition-colors group-hover:bg-ember">
            {PROFILE.initials}
          </span>
          <span className="hidden sm:flex sm:flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-cream">
              {PROFILE.name}
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_6px_#e25b38]" />
              Available
            </span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "bg-white/[0.06] text-cream"
                    : "text-text-secondary hover:bg-white/[0.04] hover:text-cream"
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] text-ember">
                  {link.code}
                </span>
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download
            className="hidden items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-wider text-cream transition-all hover:border-ember/60 hover:text-ember-bright lg:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="rounded-lg bg-ember px-4 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_8px_24px_-10px_rgba(226,91,56,0.75)] transition-all hover:bg-ember-bright sm:px-5"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-surface text-cream md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0d0b0b]/98 px-5 pb-6 pt-3 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={`flex items-center gap-3 rounded-lg px-3.5 py-3 text-left text-sm font-medium ${
                  activeSection === link.id
                    ? "bg-ember/14 text-cream"
                    : "text-text-secondary hover:bg-white/[0.04]"
                }`}
              >
                <span className="font-mono text-xs text-ember">{link.code}</span>
                {link.label}
              </button>
            ))}
            <div className="mt-3 flex gap-2 border-t border-white/10 pt-3">
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-xs font-semibold text-cream"
              >
                <Download className="h-3.5 w-3.5" />
                Resume
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("contact")}
                className="flex-1 rounded-lg bg-ember px-4 py-2.5 text-xs font-semibold text-white"
              >
                Contact
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
