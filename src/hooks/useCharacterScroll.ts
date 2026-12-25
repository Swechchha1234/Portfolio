"use client";

import { useEffect, useRef, useState } from "react";
import type { CharacterState } from "@/components/Character";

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
  characterState: CharacterState;
  facing: "left" | "right";
  scrollProgress: number;
  isScrolling: boolean;
  isVisibleFloating: boolean;
}

const SECTION_DEFAULT_POSE: Record<SectionId, CharacterState> = {
  hero: "waving",
  about: "standing",
  skills: "pointing",
  experience: "sitting",
  projects: "working",
  education: "certificate",
  certifications: "certificate",
  contact: "goodbye",
};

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
  const [isScrolling, setIsScrolling] = useState(false);
  const [isIdleEating, setIsIdleEating] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [isVisibleFloating, setIsVisibleFloating] = useState(false);

  const lastScrollY = useRef(0);
  const scrollStopTimer = useRef<number | null>(null);
  const idleSnackTimer = useRef<number | null>(null);
  const activeSectionRef = useRef<SectionId>("hero");

  useEffect(() => {
    activeSectionRef.current = activeSection;
    if (activeSection !== "experience") {
      setIsIdleEating(false);
      if (idleSnackTimer.current) {
        window.clearTimeout(idleSnackTimer.current);
        idleSnackTimer.current = null;
      }
    }
  }, [activeSection]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const clearTimers = () => {
      if (scrollStopTimer.current) {
        window.clearTimeout(scrollStopTimer.current);
        scrollStopTimer.current = null;
      }
      if (idleSnackTimer.current) {
        window.clearTimeout(idleSnackTimer.current);
        idleSnackTimer.current = null;
      }
    };

    const scheduleExperienceSnack = () => {
      if (prefersReduced) return;
      if (idleSnackTimer.current) window.clearTimeout(idleSnackTimer.current);
      idleSnackTimer.current = window.setTimeout(() => {
        if (activeSectionRef.current === "experience") {
          setIsIdleEating(true);
        }
      }, 2800);
    };

    const handleScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      setScrollProgress(progress);
      setIsVisibleFloating(y > window.innerHeight * 0.62);

      // Update facing slightly based on scroll delta
      const delta = y - lastScrollY.current;
      if (Math.abs(delta) > 2) {
        setFacing(delta > 0 ? "right" : "left");
      }
      lastScrollY.current = y;

      // Active section detection centered at 42% viewport height
      const probeY = y + window.innerHeight * 0.42;
      let detected: SectionId = "hero";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (probeY >= top) {
          detected = id;
        }
      }
      setActiveSection(detected);

      // Resume walking when scrolling
      if (!prefersReduced) {
        setIsScrolling(true);
        setIsIdleEating(false);
        if (scrollStopTimer.current) window.clearTimeout(scrollStopTimer.current);
        if (idleSnackTimer.current) window.clearTimeout(idleSnackTimer.current);

        scrollStopTimer.current = window.setTimeout(() => {
          setIsScrolling(false);
          if (activeSectionRef.current === "experience") {
            scheduleExperienceSnack();
          }
        }, 260);
      }
    };

    handleScroll();
    // If visitor lands straight on experience via anchor link
    if (activeSectionRef.current === "experience") {
      scheduleExperienceSnack();
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      clearTimers();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  let characterState: CharacterState = SECTION_DEFAULT_POSE[activeSection];
  if (isScrolling && activeSection !== "hero") {
    characterState = "walking";
  } else if (activeSection === "experience" && isIdleEating) {
    characterState = "eating";
  }

  return {
    activeSection,
    characterState,
    facing,
    scrollProgress,
    isScrolling,
    isVisibleFloating,
  };
}
