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
import { CommunityQA } from "@/components/CommunityQA";
import { Contact } from "@/components/Contact";
import { CyberRobot3D } from "@/components/CyberRobot3D";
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
    <div className="relative min-h-screen bg-[#060907] text-ink">
      {/* Pure 3D procedural working robotic girl (ZERO static images!):
          visor eyes track cursor -> pulls back to reveal neck pistons, spinning gyro reactor,
          working robotic hand + holographic terminal, and full-body skating stride! */}
      <CyberRobot3D activeSection={activeSection} dimmed={Boolean(drawerContent)} />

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
        <CommunityQA />
        <Contact />
      </main>

      <footer className="section-scrim relative z-20 border-t border-white/15 px-6 py-8 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row lg:pr-44">
          <p className="text-sm text-ink-secondary">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-cyber-yellow"
          >
            Back to top <ArrowUp className="h-4 w-4" />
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
