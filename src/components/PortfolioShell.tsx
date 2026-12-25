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
import { CyberGirl3D } from "@/components/CyberGirl3D";
import {
  ProjectPreviewDrawer,
  type DrawerContent,
} from "@/components/ProjectPreviewDrawer";
import { useCharacterScroll } from "@/hooks/useCharacterScroll";
import { PROJECTS, type ProjectItem } from "@/data/projects";
import { PROFILE } from "@/data/profile";

export function PortfolioShell() {
  const { activeSection, scrollProgress } = useCharacterScroll();
  const [drawerContent, setDrawerContent] = useState<DrawerContent>(null);

  const openProjectById = (projectId: string) => {
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) setDrawerContent({ kind: "project", item: found });
  };

  const handleSelectProject = (project: ProjectItem) => {
    setDrawerContent({ kind: "project", item: project });
  };

  return (
    <div className="relative min-h-screen bg-[#050505] text-ink">
      {/* Real-time Three.js 3D animated cybernetic girl:
          centered in Hero tracking cursor gaze, then runs & skates down the page on scroll! */}
      <CyberGirl3D dimmed={Boolean(drawerContent)} />

      <Navbar activeSection={activeSection} scrollProgress={scrollProgress} />

      <main className="relative z-20">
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

      <footer className="relative z-20 border-t border-white/10 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:text-green-accent"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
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
