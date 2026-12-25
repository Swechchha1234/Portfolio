"use client";

import { useEffect, useRef, useState } from "react";

export type SectionId =
  | "hero"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "education"
  | "certifications"
  | "contact";

interface ScrollCompanionState {
  activeSection: SectionId;
  scrollProgress: number;
  isVisibleFloating: boolean;
}

const SECTION_ORDER: SectionId[] = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "certifications",
  "contact",
];

export function useCharacterScroll(): ScrollCompanionState {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisibleFloating, setIsVisibleFloating] = useState(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setScrollProgress(progress);
      setIsVisibleFloating(y > window.innerHeight * 0.65);

      const probeY = y + window.innerHeight * 0.42;
      let detected: SectionId = "hero";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && probeY >= el.offsetTop) {
          detected = id;
        }
      }
      setActiveSection(detected);
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return {
    activeSection,
    scrollProgress,
    isVisibleFloating,
  };
}
