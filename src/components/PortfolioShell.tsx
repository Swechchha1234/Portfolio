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
import { FloatingGuideDock } from "@/components/CharacterCompanion";
import {
  ProjectPreviewDrawer,
  type DrawerContent,
} from "@/components/ProjectPreviewDrawer";
import { useCharacterScroll } from "@/hooks/useCharacterScroll";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function PortfolioShell() {
  const { activeSection, scrollProgress, isVisibleFloating } =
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

      <FloatingGuideDock
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        visible={isVisibleFloating && !drawerContent}
      />

      <footer className="border-t border-white/[0.08] bg-surface py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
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
