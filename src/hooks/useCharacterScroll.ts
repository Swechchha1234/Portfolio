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
  | "community"
  | "contact";

interface ScrollState {
  activeSection: SectionId;
  scrollProgress: number;
}

const SECTION_ORDER: SectionId[] = [
  "hero",
  "about",
  "skills",
  "experience",
  "projects",
  "education",
  "certifications",
  "community",
  "contact",
];

export function useCharacterScroll(): ScrollState {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [scrollProgress, setScrollProgress] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);

      const probeY = y + window.innerHeight * 0.42;
      let detected: SectionId = "hero";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && probeY >= el.offsetTop) detected = id;
      }
      setActiveSection(detected);
      rafRef.current = null;
    };

    const onScroll = () => {
      if (rafRef.current === null) rafRef.current = window.requestAnimationFrame(update);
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

  return { activeSection, scrollProgress };
}
