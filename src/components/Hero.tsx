"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "@/data/profile";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".h-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen flex-col justify-between px-6 pb-12 pt-28 sm:px-10 sm:pt-32"
    >
      {/* Subtle readability gradient at top and bottom leaving the center completely clear for her close-up face */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#060607] via-[#060607]/65 to-transparent"
      />

      <div className="relative z-20 mx-auto max-w-5xl text-center">
        <p className="h-reveal font-mono text-[11px] uppercase tracking-[0.26em] text-ink-secondary">
          Software Engineer <span className="mx-2 text-accent">/</span> Full-Stack{" "}
          <span className="mx-2 text-accent">/</span> AI
        </p>
        <h1 className="h-reveal mt-3 font-display text-[clamp(2.6rem,7.2vw,6.1rem)] font-semibold leading-[0.96] tracking-[-0.04em] text-ink">
          Swechchha Sahu<span className="text-accent">.</span>
        </h1>
      </div>

      {/* Unobstructed focal zone for the 3D close-up face */}
      <div className="min-h-[380px] sm:min-h-[450px]" aria-hidden="true" />

      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
        <div className="h-reveal max-w-md">
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {PROFILE.description}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
            Move cursor to guide gaze · Scroll to reveal
          </p>
        </div>

        <div className="h-reveal flex flex-wrap items-center justify-center gap-8">
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="border-b border-accent pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:text-accent"
          >
            Selected Work ↗
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="border-b border-white/30 pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-colors hover:border-ink hover:text-ink"
          >
            Get in Touch ↗
          </button>
          <a
            href={PROFILE.resumePath}
            download
            className="border-b border-white/15 pb-1 font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
          >
            Resume ↓
          </a>
        </div>
      </div>
    </section>
  );
}
