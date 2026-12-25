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

  // Reset preview mode when switching items
  useEffect(() => {
    setViewMode("showcase");
  }, [content?.kind, content?.item.id]);

  // Body scroll lock & Escape key handling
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-charcoal/45 backdrop-blur-[2px]"
          />

          {/* Slide-in Drawer Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className={`relative z-10 flex h-full w-full flex-col overflow-hidden bg-cream shadow-2xl transition-[max-width] duration-300 ${
              expanded ? "max-w-[100vw]" : "max-w-full sm:max-w-[640px] lg:max-w-[740px]"
            }`}
          >
            {/* Top Toolbar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-charcoal/10 bg-ivory/95 px-5 py-4 backdrop-blur sm:px-7">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-terracotta/14 font-mono text-xs font-semibold text-terracotta">
                  {content.kind === "project" ? (
                    content.item.index
                  ) : (
                    <Award className="h-4 w-4" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal-muted">
                    {content.kind === "project"
                      ? `${content.item.category} · ${content.item.affiliation}`
                      : `Verified Certificate · ${content.item.issuer}`}
                  </p>
                  <h3 className="truncate font-serif text-lg font-semibold text-charcoal">
                    {content.item.title}
                  </h3>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {content.kind === "project" && (
                  <button
                    type="button"
                    onClick={() => setExpanded((v) => !v)}
                    aria-label={expanded ? "Exit full screen preview" : "Expand full screen preview"}
                    className="hidden h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-cream text-charcoal transition-colors hover:border-terracotta hover:text-terracotta sm:inline-flex"
                  >
                    {expanded ? (
                      <Minimize2 className="h-4 w-4" />
                    ) : (
                      <Maximize2 className="h-4 w-4" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview drawer"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-charcoal/15 bg-cream text-charcoal transition-colors hover:bg-charcoal hover:text-cream"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              {content.kind === "project" ? (
                <div className="space-y-6">
                  {/* View mode switcher when live iframe is allowed */}
                  {content.item.allowIframe && content.item.liveUrl && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-charcoal/10 bg-ivory p-2">
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setViewMode("showcase")}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                            viewMode === "showcase"
                              ? "bg-charcoal text-cream"
                              : "text-charcoal-soft hover:text-charcoal"
                          }`}
                        >
                          <ImageIcon className="h-3.5 w-3.5" />
                          Showcase
                        </button>
                        <button
                          type="button"
                          onClick={() => setViewMode("live")}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                            viewMode === "live"
                              ? "bg-terracotta text-cream"
                              : "text-charcoal-soft hover:text-charcoal"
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
                        className="inline-flex items-center gap-1 px-2 text-xs font-semibold text-terracotta hover:underline"
                      >
                        Open Live Website
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}

                  {/* Preview Canvas */}
                  <div
                    className={`relative overflow-hidden rounded-[1.75rem] border border-charcoal/10 bg-ivory ${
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

                  {/* Honest header/embedding note */}
                  {content.item.iframeNote && (
                    <div className="flex items-start gap-2.5 rounded-2xl border border-terracotta/20 bg-peach/25 px-4 py-3 text-xs leading-relaxed text-charcoal-soft">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                      <span>{content.item.iframeNote}</span>
                    </div>
                  )}

                  {/* External action buttons */}
                  <div className="flex flex-wrap gap-3">
                    {content.item.liveUrl && (
                      <a
                        href={content.item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-terracotta px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-terracotta-dark"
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
                        className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-5 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:border-charcoal"
                      >
                        <Github className="h-4 w-4" />
                        Source Code
                      </a>
                    )}
                  </div>

                  {/* Case Study Details */}
                  <div className="grid gap-5 border-t border-charcoal/10 pt-6 sm:grid-cols-2">
                    <div className="rounded-2xl border border-charcoal/8 bg-ivory/80 p-5">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                        Business Problem
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                        {content.item.businessProblem}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-charcoal/8 bg-ivory/80 p-5">
                      <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal">
                        Overview &amp; Context
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-soft">
                        {content.item.shortDescription}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-charcoal-muted">
                        Status:{" "}
                        <span className="font-semibold text-charcoal">
                          {content.item.status}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                      My Contributions
                    </h4>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-charcoal-soft">
                      {content.item.contribution.map((line) => (
                        <li key={line} className="flex gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                      Technology Stack
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {content.item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-charcoal/12 bg-ivory px-3.5 py-1.5 font-mono text-xs font-medium text-charcoal"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                /* Certificate Preview Content */
                <div className="space-y-6">
                  <div className="relative flex min-h-[260px] flex-col items-center justify-center rounded-[2rem] border border-terracotta/25 bg-gradient-to-br from-cream via-ivory to-peach/45 p-8 text-center shadow-inner">
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-charcoal text-peach shadow-md">
                      <Award className="h-8 w-8" />
                    </span>
                    <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                      {content.item.issuer} · {content.item.platform}
                    </p>
                    <h4 className="mt-2 font-serif text-3xl font-semibold leading-tight text-charcoal">
                      {content.item.title}
                    </h4>
                    <p className="mt-3 text-xs text-charcoal-muted">
                      Awarded to{" "}
                      <span className="font-semibold text-charcoal">
                        Swechchha Sahu
                      </span>
                    </p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-charcoal/12 bg-cream/90 px-4 py-1.5 font-mono text-[10px] text-charcoal-soft">
                      <span>Official certificate scan / ID can be attached once uploaded</span>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                      Focus Areas
                    </h5>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                      {content.item.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {content.item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-peach/45 px-3.5 py-1.5 font-mono text-xs font-medium text-charcoal"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Prev/Next Navigation for projects */}
            {content.kind === "project" && (
              <div className="flex shrink-0 items-center justify-between border-t border-charcoal/10 bg-ivory/95 px-5 py-3.5 sm:px-7">
                <button
                  type="button"
                  onClick={() => navigateProject(-1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-cream px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous Project
                </button>
                <span className="hidden font-mono text-[11px] text-charcoal-muted sm:inline">
                  {currentProjectIndex + 1} / {projects.length}
                </span>
                <button
                  type="button"
                  onClick={() => navigateProject(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-cream px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:border-terracotta hover:text-terracotta"
                >
                  Next Project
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
