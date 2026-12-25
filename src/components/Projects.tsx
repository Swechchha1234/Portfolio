"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXTRA_FREELANCE_NOTE, PROJECTS, type ProjectItem } from "@/data/projects";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS = ["All", "Fintech", "Marketing & CMS", "SaaS", "Freelance E-commerce"] as const;

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
              04 — Selected Work
            </p>
            <h2 className="mt-4 font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
              Featured projects.
            </h2>
          </div>

          <div className="flex flex-wrap gap-5">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  filter === cat
                    ? "text-ink underline decoration-accent decoration-1 underline-offset-8"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              onClick={() => onSelectProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelectProject(project);
                }
              }}
              role="button"
              tabIndex={0}
              className="group grid cursor-pointer gap-5 py-9 transition-all duration-300 hover:pl-3 md:grid-cols-12 md:items-center"
            >
              <span className="font-mono text-sm tracking-[0.16em] text-ink-muted transition-colors group-hover:text-accent md:col-span-2">
                {project.index}
              </span>

              <div className="md:col-span-5">
                <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-accent sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                  {project.affiliation} · {project.category}
                </p>
              </div>

              <div className="md:col-span-4">
                <p className="text-sm leading-relaxed text-ink-secondary">
                  {project.shortDescription}
                </p>
                <p className="mt-2 font-mono text-[10.5px] text-ink-muted">
                  {project.technologies.join(" · ")}
                </p>
              </div>

              <div className="flex md:col-span-1 md:justify-end">
                <ArrowUpRight className="h-5 w-5 text-ink-muted transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-muted">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            + {EXTRA_FREELANCE_NOTE.count}
          </span>{" "}
          — {EXTRA_FREELANCE_NOTE.summary}
        </p>
      </div>
    </section>
  );
}
