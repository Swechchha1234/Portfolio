"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SectionId } from "@/hooks/useCharacterScroll";

interface HeroPortraitProps {
  className?: string;
}

/**
 * High-fashion cinematic cybernetic portrait driven by the user's exact reference image.
 * Features mouse-tracking 3D depth parallax, subtle animated ember circuitry traces,
 * optical scan sweep, and dark obsidian edge blending.
 */
export function HeroPortrait({ className = "" }: HeroPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 8, y: px * 10 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className={`relative mx-auto w-full max-w-[460px] [perspective:1200px] ${
        tabHidden ? "hud-paused" : ""
      } ${className}`}
    >
      {/* Ambient cinematic backglow matching image ember circuitry */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_60%_40%,rgba(226,91,56,0.34),rgba(183,92,67,0.12)_48%,transparent_72%)] blur-3xl anim-ember-pulse"
      />

      {/* Interactive 3D parallax housing */}
      <div
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0b0b] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out"
      >
        {/* Top precision telemetry rail */}
        <div className="relative z-20 flex items-center justify-between border-b border-white/[0.07] bg-black/55 px-4 py-2.5 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_#e25b38] anim-ember-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary">
              SYS.PORTFOLIO // 2026
            </span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.14em] text-text-muted">
            22.7196° N
          </span>
        </div>

        {/* Portrait stage */}
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0a0909]">
          <Image
            src="/character/android-hero.jpg"
            alt="Futuristic cybernetic android visual guide for Swechchha Sahu's portfolio"
            fill
            priority
            sizes="(max-width: 1024px) 92vw, 460px"
            className="object-cover object-top anim-portrait-breathe contrast-[1.06] brightness-[0.98]"
          />

          {/* Seamless dark obsidian edge vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(10,9,9,0.58)_82%,rgba(10,9,9,0.92)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0a0909] via-[#0a0909]/65 to-transparent"
          />

          {/* Subtle optical scanline sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-transparent via-ember/18 to-transparent anim-scan-sweep"
          />

          {/* Fine animated SVG circuit frame accent */}
          <svg
            aria-hidden="true"
            viewBox="0 0 400 500"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <path
              d="M24 96 V34 H92"
              stroke="#E25B38"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              className="anim-circuit-trace"
            />
            <path
              d="M376 96 V34 H308"
              stroke="#FF7A45"
              strokeOpacity="0.5"
              strokeWidth="1.2"
              className="anim-circuit-trace"
            />
            <path
              d="M376 410 V466 H308"
              stroke="#E25B38"
              strokeOpacity="0.55"
              strokeWidth="1.2"
              className="anim-circuit-trace"
            />
            <circle cx="92" cy="34" r="2.2" fill="#FF7A45" className="anim-ember-pulse" />
            <circle cx="308" cy="466" r="2.2" fill="#E25B38" className="anim-ember-pulse" />
          </svg>

          {/* Minimal bottom overlay caption */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between p-5">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ember-bright">
                Neural Interface
              </p>
              <p className="mt-0.5 font-display text-sm font-medium tracking-wide text-cream">
                Full-Stack × AI Engineering
              </p>
            </div>
            <div className="rounded-lg border border-white/12 bg-black/60 px-2.5 py-1.5 text-right backdrop-blur-md">
              <p className="font-mono text-[9px] uppercase tracking-widest text-text-muted">
                Status
              </p>
              <p className="font-mono text-[10px] font-semibold text-cream">
                ONLINE
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface FloatingGuideDockProps {
  activeSection: SectionId;
  scrollProgress: number;
  visible: boolean;
}

const SECTION_META: Record<SectionId, { code: string; label: string }> = {
  hero: { code: "00", label: "INTRO" },
  about: { code: "01", label: "PROFILE" },
  skills: { code: "02", label: "TECH STACK" },
  experience: { code: "03", label: "EXPERIENCE" },
  projects: { code: "04", label: "WORK" },
  education: { code: "05", label: "EDUCATION" },
  certifications: { code: "06", label: "CERTS" },
  contact: { code: "07", label: "CONNECT" },
};

/**
 * Refined dark editorial HUD dock synced to scroll progress.
 * Uses the user's actual cybernetic portrait inside a circular progress ring.
 */
export function FloatingGuideDock({
  activeSection,
  scrollProgress,
  visible,
}: FloatingGuideDockProps) {
  const meta = SECTION_META[activeSection];
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - scrollProgress);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed bottom-6 right-6 z-30 hidden items-center gap-3.5 rounded-full border border-white/12 bg-[#121010]/85 p-2 pr-4 shadow-[0_18px_50px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl transition-all duration-500 lg:flex ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {/* Portrait avatar wrapped in live scroll progress ring */}
      <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 60 60">
          <circle
            cx="30"
            cy="30"
            r={radius}
            stroke="rgba(247,241,234,0.1)"
            strokeWidth="2"
            fill="none"
          />
          <circle
            cx="30"
            cy="30"
            r={radius}
            stroke="#E25B38"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-[stroke-dashoffset] duration-150"
          />
        </svg>
        <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/15">
          <Image
            src="/character/android-hero.jpg"
            alt=""
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </div>
      </div>

      {/* Live section telemetry */}
      <div className="min-w-[96px]">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] font-semibold text-ember-bright">
            {meta.code}
          </span>
          <span className="h-px w-3 bg-white/20" />
          <span className="font-mono text-[10px] tracking-[0.14em] text-text-muted">
            {Math.round(scrollProgress * 100)}%
          </span>
        </div>
        <p className="mt-0.5 font-display text-xs font-semibold tracking-wider text-cream">
          {meta.label}
        </p>
      </div>
    </div>
  );
}
