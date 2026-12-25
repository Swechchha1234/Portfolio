"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

interface ExperienceProps {
  onOpenProject: (projectId: string) => void;
}

export function Experience({ onOpenProject }: ExperienceProps) {
  return (
    <section id="experience" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-yellow">
          03 · Professional Experience
        </p>

        <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-5xl">
          Where I&apos;ve built and shipped.
        </h2>

        <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="grid gap-8 py-12 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-cyber-green">
                  {exp.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {exp.company}
                </h3>
                <p className="mt-1 text-base font-medium text-cyber-yellow">
                  {exp.role}
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  {exp.location} · {exp.type}
                </p>
              </div>

              <div className="lg:col-span-8">
                <p className="text-base leading-relaxed text-ink-secondary">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-white sm:text-[15px]">
                  {exp.responsibilities.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyber-yellow" />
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
                      className="group inline-flex items-center gap-1 border-b border-cyber-green pb-0.5 text-sm font-semibold text-cyber-green transition-colors hover:text-cyber-yellow"
                    >
                      <span>{proj.name}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  ))}
                </div>

                <p className="mt-5 text-xs font-medium text-ink-muted">
                  {exp.technologies.join(" · ")}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
