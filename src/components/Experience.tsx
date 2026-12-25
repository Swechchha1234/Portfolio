"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

interface ExperienceProps {
  onOpenProject: (projectId: string) => void;
}

export function Experience({ onOpenProject }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative border-y border-white/[0.06] bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
            03 // Experience
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            Career timeline.
          </h2>
        </div>

        <div className="relative mt-14 space-y-8 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute bottom-6 left-3.5 top-6 hidden w-px bg-gradient-to-b from-ember via-white/15 to-transparent sm:block"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-white/[0.08] bg-surface-elevated p-6 sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] top-9 hidden h-2.5 w-2.5 rounded-full bg-ember shadow-[0_0_12px_#e25b38] ring-4 ring-surface sm:block"
              />

              <div className="flex flex-col gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-ember/30 bg-ember/10 font-display text-sm font-bold text-ember-bright">
                    {exp.initials}
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight text-cream">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-ember-bright">
                      {exp.role}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-4 font-mono text-[11px] text-text-muted">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {exp.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                <span className="w-fit rounded-lg border border-white/12 bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-cream">
                  {exp.period}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {exp.summary}
              </p>

              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                    Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-text-secondary">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ember" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-xl border border-ember/20 bg-ember/[0.05] p-4">
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-ember-bright">
                      Key Impact
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-cream/90">
                      {exp.achievements.map((ach) => (
                        <li key={ach} className="flex gap-2">
                          <span className="text-ember-bright">→</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-text-muted">
                      Associated Projects
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {exp.projects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
                          className="group inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-bg px-3.5 py-2 text-xs font-medium text-cream transition-all hover:border-ember/60 hover:text-ember-bright"
                        >
                          <span>{proj.name}</span>
                          <span className="text-[10px] text-text-muted">
                            · {proj.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-white/[0.08] bg-white/[0.025] px-2.5 py-1 font-mono text-[10.5px] text-text-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
