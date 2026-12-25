"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ExternalLink,
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Globe,
  Image as ImageIcon,
  Award,
  CheckCircle2,
  Info,
  Github,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import type { CertificationItem } from "@/data/education";
import { ProjectVisual } from "@/components/ProjectVisual";

export type DrawerContent =
  | { kind: "project"; item: ProjectItem }
  | { kind: "certificate"; item: CertificationItem }
  | null;

interface ProjectPreviewDrawerProps {
  content: DrawerContent;
  projects: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectPreviewDrawer({
  content,
  projects,
  onClose,
  onSelectProject,
}: ProjectPreviewDrawerProps) {
  const [expanded, setExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<"showcase" | "live">("showcase");

  useEffect(() => {
    setViewMode("showcase");
  }, [content?.kind, content?.item.id]);

  useEffect(() => {
    if (!content) {
      setExpanded(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [content, onClose]);

  const currentProjectIndex =
    content?.kind === "project"
      ? projects.findIndex((p) => p.id === content.item.id)
      : -1;

  const navigateProject = (dir: -1 | 1) => {
    if (currentProjectIndex < 0) return;
    const nextIdx = (currentProjectIndex + dir + projects.length) % projects.length;
    onSelectProject(projects[nextIdx]);
  };

  return (
    <AnimatePresence>
      {content && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={
            content.kind === "project"
              ? `${content.item.title} preview`
              : `${content.item.title} certificate preview`
          }
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={`relative z-10 flex h-full w-full flex-col overflow-hidden border-l border-white/10 bg-[#0d0b0b] shadow-2xl transition-[max-width] duration-300 ${
              expanded ? "max-w-[100vw]" : "max-w-full sm:max-w-[660px] lg:max-w-[760px]"
            }`}
          >
            {/* Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] bg-surface px-5 py-4 sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ember/35 bg-ember/12 font-mono text-xs font-semibold text-ember-bright">
                  {content.kind === "project" ? (
                    content.item.index
                  ) : (
                    <Award className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] uppercase tracking-[0.16em] text-text-muted">
                    {content.kind === "project"
                      ? `${content.item.category} // ${content.item.affiliation}`
                      : `Verified Credential // ${content.item.issuer}`}
                  </p>
                  <h3 className="truncate font-display text-lg font-semibold text-cream">
                    {content.item.title}
                  </h3>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {content.kind === "project" && (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Exit full screen" : "Expand full screen"}
                    className="hidden h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-bg text-text-secondary transition-colors hover:border-ember/50 hover:text-cream sm:inline-flex"
                  >
                    {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/12 bg-bg text-cream transition-colors hover:border-ember hover:bg-ember hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {content.kind === "project" ? (
                <div className="space-y-6">
                  {content.item.allowIframe && content.item.liveUrl && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-surface p-2">
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewMode("showcase")}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                            viewMode === "showcase"
                              ? "bg-white/10 text-cream"
                              : "text-text-muted hover:text-cream"
                          }`}
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                          Showcase
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode("live")}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                            viewMode === "live"
                              ? "bg-ember text-white"
                              : "text-text-muted hover:text-cream"
                          }`}
                        >
                          <Globe className="h-3.5 w-3.5" />
                          Live Embed
                        </button>
                      </div>
                      <a
                        href={content.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2 font-mono text-[11px] text-ember-bright hover:underline"
                      >
                        Open Live
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  )}

                  <div
                    className={`relative overflow-hidden rounded-xl border border-white/10 bg-surface ${
                      expanded ? "h-[58vh] min-h-[380px]" : "h-64 sm:h-80"
                    }`}
                  >
                    {viewMode === "live" &&
                    content.item.allowIframe &&
                    content.item.liveUrl ? (
                      <iframe
                        src={content.item.liveUrl}
                        title={`${content.item.title} live website`}
                        className="h-full w-full bg-white"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        loading="lazy"
                      />
                    ) : (
                      <ProjectVisual project={content.item} />
                    )}
                  </div>

                  {content.item.iframeNote && (
                    <div className="flex items-start gap-2.5 rounded-xl border border-ember/25 bg-ember/[0.06] px-4 py-3 text-xs leading-relaxed text-text-secondary">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-ember-bright" />
                      <span>{content.item.iframeNote}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-3">
                    {content.item.liveUrl && (
                      <a
                        href={content.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-ember px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ember-bright"
                      >
                        Open Live Website
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                    {content.item.githubUrl && (
                      <a
                        href={content.item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:border-white/30"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </a>
                    )}
                  </div>

                  <div className="grid gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-2">
                    <div className="rounded-xl border border-white/[0.07] bg-surface p-5">
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ember-bright">
                        Business Problem
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                        {content.item.businessProblem}
                      </p>
                    </div>
                    <div className="rounded-xl border border-white/[0.07] bg-surface p-5">
                      <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-cream">
                        Context
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                        {content.item.shortDescription}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-text-muted">
                        Status: <span className="text-cream">{content.item.status}</span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                      My Contributions
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-text-secondary">
                      {content.item.contribution.map((line) => (
                        <li key={line} className="flex gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-ember-bright" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                      Technology Stack
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {content.item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-surface px-3 py-1.5 font-mono text-[11px] text-cream"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="relative flex min-h-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-ember/25 bg-surface p-8 text-center">
                    <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />
                    <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-xl border border-ember/35 bg-ember/15 text-ember-bright">
                      <Award className="h-7 w-7" />
                    </span>
                    <p className="relative z-10 mt-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ember-bright">
                      {content.item.issuer} · {content.item.platform}
                    </p>
                    <h4 className="relative z-10 mt-2 font-display text-2xl font-semibold text-cream sm:text-3xl">
                      {content.item.title}
                    </h4>
                    <p className="relative z-10 mt-3 text-xs text-text-muted">
                      Awarded to <span className="font-medium text-cream">Swechchha Sahu</span>
                    </p>
                    <span className="relative z-10 mt-5 rounded border border-white/10 bg-bg/80 px-3.5 py-1.5 font-mono text-[10px] text-text-muted">
                      Attach official credential ID &amp; scan once uploaded
                    </span>
                  </div>

                  <div>
                    <h5 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                      Covered Areas
                    </h5>
                    <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                      {content.item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {content.item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-white/10 bg-surface px-3 py-1.5 font-mono text-[11px] text-cream"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {content.kind === "project" && (
              <div className="flex shrink-0 items-center justify-between border-t border-white/[0.08] bg-surface px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => navigateProject(-1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-bg px-3.5 py-2 font-mono text-[11px] text-cream transition-colors hover:border-ember/60 hover:text-ember-bright"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>
                <span className="font-mono text-[11px] text-text-muted">
                  {currentProjectIndex + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  onClick={() => navigateProject(1)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-bg px-3.5 py-2 font-mono text-[11px] text-cream transition-colors hover:border-ember/60 hover:text-ember-bright"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
