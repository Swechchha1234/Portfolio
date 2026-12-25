"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXTRA_FREELANCE_NOTE, PROJECTS, type ProjectItem } from "@/data/projects";

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS = ["All", "Fintech", "Marketing & CMS", "SaaS", "Freelance E-commerce"] as const;
const INDEX_COLORS = [
  "text-red-accent",
  "text-blue-accent",
  "text-green-accent",
  "text-red-accent",
  "text-blue-accent",
];

export function Projects({ onSelectProject }: ProjectsProps) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const visible =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-red-accent">
              04 — Selected Work
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
              Featured <span className="text-red-blue">projects</span>.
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
                    ? "text-white underline decoration-red-accent decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Borderless Interactive Editorial Index */}
        <div className="mt-14 divide-y divide-white/12 border-y border-white/12">
          {visible.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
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
              <span
                className={`font-display text-4xl font-bold tracking-tight md:col-span-2 ${
                  INDEX_COLORS[idx % INDEX_COLORS.length]
                }`}
              >
                {project.index}
              </span>

              <div className="md:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-spectrum sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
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
                <span className="inline-flex items-center gap-1 font-mono text-xs uppercase text-white transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                  <ArrowUpRight className="h-6 w-6 text-green-accent" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-muted">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-green-accent">
            + {EXTRA_FREELANCE_NOTE.count}
          </span>{" "}
          — {EXTRA_FREELANCE_NOTE.summary}
        </p>
      </div>
    </section>
  );
}
