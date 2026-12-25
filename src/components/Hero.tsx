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
        y: 34,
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
      {/* Top Centered Role Line — sits cleanly above the 3D girl's head */}
      <div className="relative z-20 mx-auto max-w-5xl text-center">
        <p className="h-reveal font-mono text-[11px] uppercase tracking-[0.26em] text-ink-secondary sm:text-xs">
          <span className="text-red-accent">Software Engineer</span>
          <span className="mx-3 text-white/25">·</span>
          <span className="text-blue-accent">Full-Stack</span>
          <span className="mx-3 text-white/25">·</span>
          <span className="text-green-accent">AI &amp; RAG</span>
        </p>

        <h1 className="h-reveal mt-3 font-display text-[clamp(2.8rem,8vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.045em] text-white">
          Swechchha <span className="text-spectrum">Sahu</span>
        </h1>
      </div>

      {/* Central open breathing space for the real-time 3D cursor-tracking cyber girl */}
      <div className="min-h-[340px] sm:min-h-[420px]" aria-hidden="true" />

      {/* Bottom borderless action & tagline row */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
        <div className="h-reveal max-w-md">
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {PROFILE.description}
          </p>
          <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-green-accent">
            ● Move cursor to guide her gaze · Scroll to skate
          </p>
        </div>

        <div className="h-reveal flex flex-wrap items-center justify-center gap-7 md:justify-end">
          <button
            type="button"
            onClick={() => scrollTo("projects")}
            className="border-b-2 border-red-accent pb-1 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-red-accent"
          >
            Explore Work ↗
          </button>
          <button
            type="button"
            onClick={() => scrollTo("contact")}
            className="border-b-2 border-blue-accent pb-1 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-blue-accent"
          >
            Hire Me ↗
          </button>
          <a
            href={PROFILE.resumePath}
            download
            className="border-b-2 border-green-accent pb-1 font-display text-sm font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-green-accent"
          >
            Resume ↓
          </a>
        </div>
      </div>
    </section>
  );
}
