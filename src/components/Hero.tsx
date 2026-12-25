"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRight, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";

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
      {/* Left readability fade so every single word is razor-sharp while her glowing face shines clearly on the right! */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,10,0.94)_0%,rgba(7,7,10,0.8)_42%,rgba(7,7,10,0.12)_76%,rgba(7,7,10,0.28)_100%)]"
      />

      <div className="relative z-20 mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <p className="h-reveal inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-amber">
            <span className="h-2 w-2 rounded-full bg-coral shadow-[0_0_10px_#ff5a36]" />
            {PROFILE.availability}
          </p>

          <h1 className="h-reveal mt-5 font-display text-[clamp(2.8rem,6.5vw,5.4rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
            Hi, I&apos;m{" "}
            <span className="text-ember-gradient">Swechchha.</span>
          </h1>

          <p className="h-reveal mt-4 font-display text-lg font-medium text-ink-secondary sm:text-2xl">
            Software Engineer · Full-Stack Developer · AI Enthusiast
          </p>

          <p className="h-reveal mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {PROFILE.description}
          </p>

          <div className="h-reveal mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber via-coral to-crimson px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_32px_-8px_rgba(255,90,54,0.65)] transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-amber hover:text-amber"
            >
              Hire Me
            </button>

            <a
              href={PROFILE.resumePath}
              download
              className="inline-flex items-center gap-2 px-3 py-3.5 text-sm font-semibold text-ink-secondary transition-colors hover:text-white"
            >
              <Download className="h-4 w-4 text-amber" />
              Resume
            </a>
          </div>

          <p className="h-reveal mt-10 text-xs font-medium text-ink-muted">
            Move your cursor around her face to interact · Scroll down to reveal more
          </p>
        </div>
      </div>
    </section>
  );
}
