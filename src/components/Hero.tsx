"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { CyberAndroid } from "@/components/CyberAndroid";

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.from(".hero-portrait-wrap", {
        y: 24,
        scale: 0.96,
        opacity: 0,
        duration: 0.9,
        delay: 0.14,
        ease: "power3.out",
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
      className="relative flex min-h-screen items-center overflow-hidden bg-bg pt-24 pb-16 sm:pt-28"
    >
      {/* Architectural grid + restrained ambient ember light */}
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-8%] top-[10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(226,91,56,0.16),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] left-[-5%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(183,92,67,0.1),transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left editorial typography */}
        <div className="lg:col-span-7">
          <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-text-secondary backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_#e25b38] anim-ember-pulse" />
            {PROFILE.availability}
          </div>

          <h1 className="hero-stagger mt-7 font-display text-[2.9rem] font-semibold leading-[1.01] tracking-[-0.035em] text-cream sm:text-6xl lg:text-[4.65rem]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-cream via-peach to-ember-bright bg-clip-text text-transparent">
              Swechchha.
            </span>
          </h1>

          <p className="hero-stagger mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs font-medium uppercase tracking-[0.16em] text-ember-bright sm:text-[13px]">
            <span>Software Engineer</span>
            <span className="text-white/25">/</span>
            <span>Full-Stack Developer</span>
            <span className="text-white/25">/</span>
            <span>AI Enthusiast</span>
          </p>

          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            {PROFILE.description}
          </p>

          <p className="hero-stagger mt-3 max-w-lg text-sm leading-relaxed text-text-muted">
            2+ years engineering production React, Next.js, Node.js, and fintech
            payment platforms across teams in India and Australia — plus select
            freelance builds.
          </p>

          {/* CTA Trio */}
          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-lg bg-ember px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_-12px_rgba(226,91,56,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ember-bright"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-cream transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]"
            >
              Hire Me
              <ArrowDownRight className="h-4 w-4 text-ember-bright" />
            </button>

            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-text-secondary transition-all hover:border-ember/50 hover:text-cream"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
          </div>

          {/* Minimal telemetry stats strip */}
          <div className="hero-stagger mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.08] pt-6">
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                2+
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                Years Exp
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                7+
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                Products Shipped
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                8.17
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-text-muted">
                CGPA · AI &amp; ML
              </p>
            </div>
          </div>
        </div>

        {/* Right Animated Cybernetic Android */}
        <div className="hero-portrait-wrap flex items-center justify-center lg:col-span-5">
          <div className="relative flex w-full max-w-[440px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[radial-gradient(ellipse_at_50%_40%,rgba(226,91,56,0.12),rgba(13,11,11,0.92)_68%)] px-4 pb-6 pt-5 shadow-[0_30px_90px_-28px_rgba(0,0,0,0.85)]">
            <div className="mb-1 flex w-full items-center justify-between px-2 font-mono text-[10px] uppercase tracking-[0.18em] text-text-muted">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_#e25b38] anim-ember-pulse" />
                ANIMATED GUIDE
              </span>
              <span>SCROLL TO INTERACT</span>
            </div>
            <CyberAndroid state="waving" size="hero" showHud />
          </div>
        </div>
      </div>

      {/* Minimal scroll cue */}
      <button
        type="button"
        onClick={() => scrollTo("about")}
        aria-label="Scroll to About"
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-text-muted transition-colors hover:text-ember-bright sm:flex"
      >
        <span className="h-px w-8 bg-white/20" />
        <span>Scroll</span>
        <span className="h-px w-8 bg-white/20" />
      </button>
    </section>
  );
}
