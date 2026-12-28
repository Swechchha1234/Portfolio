"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { downloadResume } from "@/lib/downloadResume";

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".h-reveal", {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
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
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-28 sm:px-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(6,9,7,0.95)_0%,rgba(6,9,7,0.82)_44%,rgba(6,9,7,0.08)_78%,rgba(6,9,7,0.22)_100%)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="h-reveal inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-cyber-green">
            <span className="h-2 w-2 rounded-full bg-cyber-yellow shadow-[0_0_12px_#e8ff3b]" />
            {PROFILE.availability}
          </p>

          <h1 className="h-reveal mt-5 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white">
            Hi, I&apos;m <span className="text-yg-gradient">Swechchha.</span>
          </h1>

          <p className="h-reveal mt-4 font-display text-lg font-medium text-white/90 sm:text-2xl">
            Software Engineer · Full-Stack Developer · AI Enthusiast
          </p>

          <p className="h-reveal mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PROFILE.description}
          </p>

          <div className="h-reveal mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-cyber-yellow px-7 py-3.5 text-sm font-bold text-[#060907] shadow-[0_12px_32px_-8px_rgba(232,255,59,0.5)] transition-all hover:-translate-y-0.5 hover:bg-cyber-green"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="rounded-full border border-white/30 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyber-green hover:text-cyber-green"
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => downloadResume()}
              className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-ink-secondary transition-colors hover:text-cyber-yellow"
            >
              <Download className="h-4 w-4 text-cyber-yellow" />
              Resume
            </button>

            <a
              href={PROFILE.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-2 py-3.5 text-sm font-semibold text-cyber-green transition-colors hover:text-cyber-yellow"
            >
              LeetCode ↗
            </a>
          </div>

          <p className="h-reveal mt-10 text-xs font-medium text-ink-muted">
            Move your cursor to guide her visor eyes · Scroll to see her work &amp; glide
          </p>
        </div>
      </div>
    </section>
  );
}
