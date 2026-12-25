"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, MapPin, Sparkles } from "lucide-react";
import { EXPERIENCES } from "@/data/experience";

interface ExperienceProps {
  onOpenProject: (projectId: string) => void;
}

export function Experience({ onOpenProject }: ExperienceProps) {
  return (
    <section
      id="experience"
      className="relative border-y border-charcoal/8 bg-ivory/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              03 · Professional Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
              Where I&apos;ve built and shipped.
            </h2>
          </div>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-terracotta/20 bg-cream px-3.5 py-1.5 text-xs text-charcoal-soft">
            <Sparkles className="h-3.5 w-3.5 text-amber" />
            <span>Pause scrolling ~3s — she takes a snack break</span>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-14 space-y-10 pl-0 sm:pl-10">
          {/* Timeline rail */}
          <div
            className="absolute bottom-6 left-4 top-6 hidden w-px bg-gradient-to-b from-terracotta via-dusty-peach to-sand sm:block"
            aria-hidden="true"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="relative rounded-[2rem] border border-charcoal/10 bg-cream p-6 shadow-[0_18px_48px_-28px_rgba(52,43,41,0.18)] sm:p-8"
            >
              {/* Timeline marker dot */}
              <span
                className="absolute -left-[31px] top-10 hidden h-3.5 w-3.5 rounded-full border-[3px] border-cream bg-terracotta shadow-sm sm:block"
                aria-hidden="true"
              />

              {/* Header */}
              <div className="flex flex-col gap-4 border-b border-charcoal/10 pb-6 md:flex-row md:items-start md:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-charcoal font-serif text-base font-semibold text-peach">
                    {exp.initials}
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-charcoal">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-terracotta">
                      {exp.role}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-charcoal-muted">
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

                <span className="w-fit rounded-full bg-peach/45 px-4 py-1.5 font-mono text-xs font-semibold text-charcoal">
                  {exp.period}
                </span>
              </div>

              <p className="mt-5 max-w-3xl text-sm leading-relaxed text-charcoal-soft sm:text-base">
                {exp.summary}
              </p>

              {/* Responsibilities & Achievements */}
              <div className="mt-6 grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                    Key Responsibilities
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-charcoal-soft">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="rounded-2xl border border-terracotta/15 bg-ivory/80 p-4">
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                      Highlights
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-charcoal">
                      {exp.achievements.map((ach) => (
                        <li key={ach} className="flex gap-2">
                          <span className="text-terracotta">✓</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Associated Projects (never redirects away — opens preview drawer!) */}
                  <div>
                    <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-muted">
                      Projects Under This Role
                    </h4>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {exp.projects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => onOpenProject(proj.id)}
                          className="group inline-flex items-center gap-1.5 rounded-full border border-charcoal/15 bg-cream px-3.5 py-2 text-xs font-semibold text-charcoal transition-all hover:border-terracotta hover:bg-terracotta hover:text-cream"
                        >
                          <span>{proj.name}</span>
                          <span className="text-[10px] font-normal opacity-75">
                            · {proj.label}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tech tags */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-charcoal/8 pt-5">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-sand/65 px-3 py-1 font-mono text-[11px] font-medium text-charcoal-soft"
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
