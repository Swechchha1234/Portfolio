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
    <section id="projects" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-green">
              04 · Featured Projects
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
              Selected work.
            </h2>
          </div>

          <div className="flex flex-wrap gap-5">
            {FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`text-sm font-semibold transition-colors ${
                  filter === cat
                    ? "text-cyber-yellow underline decoration-cyber-green decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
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
              <span className="font-display text-3xl font-bold text-cyber-yellow md:col-span-1">
                {project.index}
              </span>

              <div className="md:col-span-5">
                <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-cyber-green sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-ink-muted">
                  {project.affiliation} · {project.category}
                </p>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                  {project.shortDescription}
                </p>
                <p className="mt-2 text-xs font-semibold text-cyber-yellow/90">
                  {project.technologies.join(" · ")}
                </p>
              </div>

              <div className="flex md:col-span-1 md:justify-end">
                <ArrowUpRight className="h-6 w-6 text-white/65 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-cyber-green" />
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-8 text-sm text-ink-secondary">
          <span className="font-bold text-cyber-green">+ {EXTRA_FREELANCE_NOTE.count}</span>{" "}
          — {EXTRA_FREELANCE_NOTE.summary}
        </p>
      </div>
    </section>
  );
}
