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
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [content, onClose]);

  const idx =
    content?.kind === "project"
      ? projects.findIndex((p) => p.id === content.item.id)
      : -1;

  const nav = (dir: -1 | 1) => {
    if (idx < 0) return;
    onSelectProject(projects[(idx + dir + projects.length) % projects.length]);
  };

  return (
    <AnimatePresence>
      {content && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/84 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={`relative z-10 flex h-full w-full flex-col bg-[#080d0a] transition-[max-width] duration-300 ${
              expanded ? "max-w-[100vw]" : "max-w-full sm:max-w-[680px] lg:max-w-[780px]"
            }`}
          >
            <div className="flex shrink-0 items-center justify-between border-b border-white/15 px-6 py-5 sm:px-9">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyber-yellow">
                {content.kind === "project"
                  ? `${content.item.index} · ${content.item.category}`
                  : `Certificate · ${content.item.issuer}`}
              </p>

              <div className="flex items-center gap-4">
                {content.kind === "project" && (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Exit fullscreen" : "Expand fullscreen"}
                    className="hidden text-ink-secondary transition-colors hover:text-white sm:inline"
                  >
                    {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="text-white transition-colors hover:text-cyber-yellow"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-9">
              {content.kind === "project" ? (
                <div className="space-y-8">
                  {content.item.allowIframe && content.item.liveUrl && (
                    <div className="flex items-center gap-6 border-b border-white/15 pb-3 text-xs font-bold uppercase tracking-[0.14em]">
                      <button
                        type="button"
                        onClick={() => setViewMode("showcase")}
                        className={`inline-flex items-center gap-1.5 ${
                          viewMode === "showcase" ? "text-white" : "text-ink-muted hover:text-white"
                        }`}
                      >
                        <ImageIcon className="h-3.5 w-3.5" />
                        Overview
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode("live")}
                        className={`inline-flex items-center gap-1.5 ${
                          viewMode === "live" ? "text-cyber-green" : "text-ink-muted hover:text-white"
                        }`}
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live Embed
                      </button>
                    </div>
                  )}

                  <div className={`overflow-hidden ${expanded ? "h-[58vh] min-h-[380px]" : "h-64 sm:h-72"}`}>
                    {viewMode === "live" && content.item.allowIframe && content.item.liveUrl ? (
                      <iframe
                        src={content.item.liveUrl}
                        title={content.item.title}
                        className="h-full w-full bg-white"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                      />
                    ) : (
                      <ProjectVisual project={content.item} />
                    )}
                  </div>

                  {content.item.iframeNote && (
                    <p className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyber-yellow" />
                      <span>{content.item.iframeNote}</span>
                    </p>
                  )}

                  <div className="flex flex-wrap gap-4">
                    {content.item.liveUrl && (
                      <a
                        href={content.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-cyber-yellow px-6 py-2.5 text-sm font-bold text-[#060907] hover:bg-cyber-green"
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
                        className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-2.5 text-sm font-semibold text-white hover:border-cyber-green"
                      >
                        Source Code
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <div className="grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-cyber-green">
                        Business Problem
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {content.item.businessProblem}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-cyber-yellow">
                        Context
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {content.item.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white">
                      My Contributions
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                      {content.item.contribution.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-yellow" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-green">
                        {content.item.issuer} · {content.item.platform}
                        {content.item.issueDate ? ` · ${content.item.issueDate}` : ""}
                      </p>
                      <h4 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                        {content.item.title}
                      </h4>
                    </div>
                    {content.item.pdfUrl && (
                      <a
                        href={content.item.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-cyber-yellow px-5 py-2.5 text-xs font-bold text-[#060907] hover:bg-cyber-green"
                      >
                        Open / Download PDF
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  {content.item.pdfUrl && (
                    <div className="h-[460px] w-full overflow-hidden rounded-xl border border-white/15 bg-black/50">
                      <iframe
                        src={content.item.pdfUrl}
                        title={content.item.title}
                        className="h-full w-full"
                      />
                    </div>
                  )}

                  <p className="text-base leading-relaxed text-ink-secondary">
                    {content.item.summary}
                  </p>
                  <p className="text-sm font-semibold text-cyber-yellow">
                    {content.item.skills.join(" · ")}
                  </p>
                </div>
              )}
            </div>

            {content.kind === "project" && (
              <div className="flex shrink-0 items-center justify-between border-t border-white/15 px-6 py-4 sm:px-9">
                <button
                  type="button"
                  onClick={() => nav(-1)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-ink-secondary hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="text-xs font-semibold text-ink-muted">
                  {idx + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  onClick={() => nav(1)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-ink-secondary hover:text-white"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
