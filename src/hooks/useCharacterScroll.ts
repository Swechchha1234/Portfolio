"use client";

import { useEffect, useRef, useState } from "react";
import type { AndroidState } from "@/components/CyberAndroid";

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
  androidState: AndroidState;
  facing: "left" | "right";
  scrollProgress: number;
  isVisibleFloating: boolean;
}

const SECTION_POSES: Record<SectionId, AndroidState> = {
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
  const [isIdleBreak, setIsIdleBreak] = useState(false);
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisibleFloating, setIsVisibleFloating] = useState(false);

  const lastY = useRef(0);
  const stopTimer = useRef<number | null>(null);
  const breakTimer = useRef<number | null>(null);
  const sectionRef = useRef<SectionId>("hero");

  useEffect(() => {
    sectionRef.current = activeSection;
    if (activeSection !== "experience") {
      setIsIdleBreak(false);
      if (breakTimer.current) {
        window.clearTimeout(breakTimer.current);
        breakTimer.current = null;
      }
    }
  }, [activeSection]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const scheduleBreak = () => {
      if (prefersReduced) return;
      if (breakTimer.current) window.clearTimeout(breakTimer.current);
      breakTimer.current = window.setTimeout(() => {
        if (sectionRef.current === "experience") setIsIdleBreak(true);
      }, 2800);
    };

    const onScroll = () => {
      const y = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;

      setScrollProgress(progress);
      setIsVisibleFloating(y > window.innerHeight * 0.62);

      const delta = y - lastY.current;
      if (Math.abs(delta) > 2) setFacing(delta > 0 ? "right" : "left");
      lastY.current = y;

      const probeY = y + window.innerHeight * 0.42;
      let detected: SectionId = "hero";
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && probeY >= el.offsetTop) detected = id;
      }
      setActiveSection(detected);

      if (!prefersReduced) {
        setIsScrolling(true);
        setIsIdleBreak(false);
        if (stopTimer.current) window.clearTimeout(stopTimer.current);
        if (breakTimer.current) window.clearTimeout(breakTimer.current);

        stopTimer.current = window.setTimeout(() => {
          setIsScrolling(false);
          if (sectionRef.current === "experience") scheduleBreak();
        }, 260);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (stopTimer.current) window.clearTimeout(stopTimer.current);
      if (breakTimer.current) window.clearTimeout(breakTimer.current);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  let androidState: AndroidState = SECTION_POSES[activeSection];
  if (isScrolling && activeSection !== "hero") {
    androidState = "walking";
  } else if (activeSection === "experience" && isIdleBreak) {
    androidState = "coffee";
  }

  return {
    activeSection,
    androidState,
    facing,
    scrollProgress,
    isVisibleFloating,
  };
}
