"use client";

import { useState } from "react";
import { ArrowUp } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Certifications } from "@/components/Certifications";
import { Contact } from "@/components/Contact";
import { CyberAndroid } from "@/components/CyberAndroid";
import {
  ProjectPreviewDrawer,
  type DrawerContent,
} from "@/components/ProjectPreviewDrawer";
import { useCharacterScroll } from "@/hooks/useCharacterScroll";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function PortfolioShell() {
  const { activeSection, androidState, facing, scrollProgress, isVisibleFloating } =
    useCharacterScroll();
  const [drawerContent, setDrawerContent] = useState<DrawerContent>(null);

  const openProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setDrawerContent({ kind: "project", item: found });
  };

  const handleSelectProject = (project: ProjectItem) => {
    setDrawerContent({ kind: "project", item: project });
  };

  return (
    <div className="relative min-h-screen bg-bg text-cream">
      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Experience onOpenProject={openProjectById} />
        <Projects onSelectProject={handleSelectProject} />
        <Education />
        <Certifications
          onSelectCertificate={(cert) =>
            setDrawerContent({ kind: "certificate", item: cert })
          }
        />
        <Contact />
      </main>

      {/* Desktop Moving Cybernetic Android Companion Rail */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-5 right-5 z-30 hidden transition-all duration-500 ease-out lg:flex lg:flex-col lg:items-center ${
          isVisibleFloating && !drawerContent
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >
        <div className="rounded-2xl border border-white/[0.08] bg-[#0d0b0b]/72 px-2 pb-3 pt-1 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md">
          <CyberAndroid
            state={androidState}
            facing={facing}
            size="rail"
            showHud
          />
        </div>
      </div>

      <footer className="border-t border-white/[0.08] bg-surface py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:pr-60">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-ember/40 bg-ember/12 font-display text-xs font-bold text-cream">
              {PROFILE.initials}
            </span>
            <p className="font-mono text-[11px] text-text-muted">
              © {new Date().getFullYear()} {PROFILE.name} · Built with Next.js &amp; TypeScript
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-bg px-3.5 py-2 font-mono text-[11px] text-cream transition-colors hover:border-ember/50 hover:text-ember-bright"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      <ProjectPreviewDrawer
        content={drawerContent}
        projects={PROJECTS}
        onClose={() => setDrawerContent(null)}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
