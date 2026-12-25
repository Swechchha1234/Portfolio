"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

interface ExperienceProps {
  onOpenProject: (projectId: string) => void;
}

export function Experience({ onOpenProject }: ExperienceProps) {
  return (
    <section id="experience" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          03 — Experience
        </p>

        <h2 className="mt-5 font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-5xl">
          Career history.
        </h2>

        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="grid gap-8 py-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                  {exp.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-3xl">
                  {exp.company}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{exp.role}</p>
                <p className="mt-1 font-mono text-[11px] text-ink-muted">
                  {exp.location} · {exp.type}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {exp.summary}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-ink/90">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center gap-6">
                  {exp.projects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onOpenProject(proj.id)}
                      className="group inline-flex items-center gap-1 border-b border-white/25 pb-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <span>{proj.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  ))}
                </div>

                <p className="mt-6 font-mono text-[11px] text-ink-muted">
                  {exp.technologies.join("  ·  ")}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
