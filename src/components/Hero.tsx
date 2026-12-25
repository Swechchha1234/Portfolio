"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, Download, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Character } from "@/components/Character";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".hero-char-wrap", {
        scale: 0.9,
        y: 36,
        opacity: 0,
        duration: 0.95,
        delay: 0.18,
        ease: "back.out(1.25)",
        clearProps: "transform",
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="paper-grain relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 sm:pt-28"
    >
      {/* Subtle architectural grid & decorative organic forms */}
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-peach/35 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-amber/18 blur-3xl" />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left editorial intro */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-terracotta/25 bg-cream/85 px-4 py-1.5 text-xs font-semibold text-charcoal shadow-sm backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-terracotta animate-pulse" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className="hero-stagger mt-6 font-serif text-[2.85rem] font-semibold leading-[1.03] tracking-tight text-charcoal sm:text-6xl lg:text-[4.5rem]">
            {PROFILE.greeting}
          </h1>

          <p className="hero-stagger mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-terracotta sm:text-sm">
            <span>Software Engineer</span>
            <span className="text-dusty-peach">•</span>
            <span>Full Stack Developer</span>
            <span className="text-dusty-peach">•</span>
            <span>AI Enthusiast</span>
          </p>

          <p className="hero-stagger mt-6 max-w-2xl text-lg leading-relaxed text-charcoal-soft sm:text-xl">
            {PROFILE.description}
          </p>

          <p className="hero-stagger mt-3 max-w-xl text-sm leading-relaxed text-charcoal-muted">
            2+ years shipping production React, Next.js, Node.js, and payment
            platforms for teams in India &amp; Australia — alongside independent
            client builds.
          </p>

          {/* CTA Trio */}
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-terracotta px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_14px_30px_-14px_rgba(183,101,77,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#241D1B]"
            >
              Hire Me
              <ArrowDownRight className="h-4 w-4 text-peach" />
            </button>

            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 bg-cream/90 px-5 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta hover:text-terracotta"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          {/* Verified quick metrics */}
          <div className="hero-stagger mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-charcoal/10 pt-6">
            <div>
              <p className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                2+
              </p>
              <p className="mt-0.5 text-xs text-charcoal-muted">
                Years experience
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                7+
              </p>
              <p className="mt-0.5 text-xs text-charcoal-muted">
                Products shipped
              </p>
            </div>
            <div>
              <p className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                8.17
              </p>
              <p className="mt-0.5 text-xs text-charcoal-muted">
                B.Tech CS (AI &amp; ML)
              </p>
            </div>
          </div>
        </div>

        {/* Right Futuristic Android Companion Stage */}
        <div className="hero-char-wrap relative flex flex-col items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[420px] flex-col items-center rounded-[2.5rem] border border-charcoal/10 bg-gradient-to-b from-ivory/90 via-cream/70 to-peach/35 p-6 shadow-[0_30px_70px_-30px_rgba(52,43,41,0.22)] backdrop-blur-sm sm:p-8">
            {/* Subtle top frame tag */}
            <div className="mb-2 flex w-full items-center justify-between text-[11px] font-mono text-charcoal-muted">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-terracotta" />
                INTERACTIVE GUIDE
              </span>
              <span>{PROFILE.location.toUpperCase()}</span>
            </div>

            <Character state="waving" size="hero" showLabel />

            {/* Floating micro-chip */}
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {["React / Next.js", "Node.js", "AI & RAG"].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-charcoal/10 bg-cream/90 px-3 py-1 font-mono text-[10px] font-medium text-charcoal-soft"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() => scrollTo("about")}
        aria-label="Scroll down to About section"
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-charcoal-muted transition-colors hover:text-terracotta sm:flex"
      >
        <span>Scroll to explore</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-charcoal/25 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-terracotta" />
        </span>
      </button>
    </section>
  );
}
