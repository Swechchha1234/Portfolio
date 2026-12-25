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
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className={`relative z-10 flex h-full w-full flex-col bg-[#08080a] transition-[max-width] duration-300 ${
              expanded ? "max-w-[100vw]" : "max-w-full sm:max-w-[680px] lg:max-w-[780px]"
            }`}
          >
            {/* Top bar */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-6 py-5 sm:px-9">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-green-accent">
                {content.kind === "project"
                  ? `${content.item.index} // ${content.item.category}`
                  : `Certificate // ${content.item.issuer}`}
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
                  className="text-white transition-colors hover:text-red-accent"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-9">
              {content.kind === "project" ? (
                <div className="space-y-8">
                  {content.item.allowIframe && content.item.liveUrl && (
                    <div className="flex items-center gap-6 border-b border-white/10 pb-3 font-mono text-xs uppercase tracking-[0.16em]">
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
                          viewMode === "live" ? "text-green-accent" : "text-ink-muted hover:text-white"
                        }`}
                      >
                        <Globe className="h-3.5 w-3.5" />
                        Live Embed
                      </button>
                    </div>
                  )}

                  <div
                    className={`overflow-hidden ${
                      expanded ? "h-[58vh] min-h-[380px]" : "h-64 sm:h-72"
                    }`}
                  >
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
                    <p className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-muted">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-accent" />
                      <span>{content.item.iframeNote}</span>
                    </p>
                  )}

                  <div className="flex flex-wrap gap-6">
                    {content.item.liveUrl && (
                      <a
                        href={content.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-b-2 border-red-accent pb-1 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-red-accent"
                      >
                        Open Live Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {content.item.githubUrl && (
                      <a
                        href={content.item.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border-b-2 border-blue-accent pb-1 font-mono text-xs uppercase tracking-[0.14em] text-white hover:text-blue-accent"
                      >
                        Source Code
                        <Github className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>

                  <div className="grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-red-accent">
                        Business Problem
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {content.item.businessProblem}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-blue-accent">
                        Context
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                        {content.item.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-green-accent">
                      My Contributions
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/85">
                      {content.item.contribution.map((line) => (
                        <li key={line} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-green-accent" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <div className="space-y-6 py-10">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-blue-accent">
                    {content.item.issuer} · {content.item.platform}
                  </p>
                  <h4 className="font-display text-4xl font-bold text-white">
                    {content.item.title}
                  </h4>
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {content.item.summary}
                  </p>
                  <p className="font-mono text-xs text-green-accent">
                    {content.item.skills.join("  ·  ")}
                  </p>
                </div>
              )}
            </div>

            {content.kind === "project" && (
              <div className="flex shrink-0 items-center justify-between border-t border-white/10 px-6 py-4 sm:px-9">
                <button
                  type="button"
                  onClick={() => nav(-1)}
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" /> Prev
                </button>
                <span className="font-mono text-[11px] text-ink-muted">
                  {idx + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  onClick={() => nav(1)}
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:text-white"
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
