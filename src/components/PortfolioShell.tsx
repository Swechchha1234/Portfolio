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
import { Character } from "@/components/Character";
import {
  ProjectPreviewDrawer,
  type DrawerContent,
} from "@/components/ProjectPreviewDrawer";
import { useCharacterScroll } from "@/hooks/useCharacterScroll";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function PortfolioShell() {
  const { activeSection, characterState, facing, scrollProgress, isVisibleFloating } =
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
    <div className="relative min-h-screen bg-cream text-charcoal">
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

      {/* Desktop fixed futuristic character guide rail — coordinates with scroll without overlapping text */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed bottom-6 right-5 z-30 hidden transition-all duration-500 ease-out lg:flex lg:flex-col lg:items-center ${
          isVisibleFloating && !drawerContent
            ? "translate-y-0 opacity-100"
            : "translate-y-10 opacity-0"
        }`}
      >
        <div className="rounded-[2rem] border border-charcoal/10 bg-cream/75 px-3 pb-3 pt-2 shadow-[0_20px_50px_-24px_rgba(52,43,41,0.22)] backdrop-blur-sm">
          <Character
            state={characterState}
            facing={facing}
            size="md"
            showLabel
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-charcoal/10 bg-ivory/90 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8 lg:pr-56">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal font-serif text-xs font-semibold text-cream">
              {PROFILE.initials}
            </span>
            <p className="text-xs text-charcoal-muted">
              © {new Date().getFullYear()} {PROFILE.name} · Crafted with Next.js,
              TypeScript &amp; thoughtful motion.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-cream px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </footer>

      {/* Reusable Right-Side Preview Drawer (Projects & Certifications) */}
      <ProjectPreviewDrawer
        content={drawerContent}
        projects={PROJECTS}
        onClose={() => setDrawerContent(null)}
        onSelectProject={handleSelectProject}
      />
    </div>
  );
}
