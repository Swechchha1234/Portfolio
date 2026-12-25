"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-charcoal/8 bg-ivory/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            05 · Education
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
            Academic foundations.
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between gap-4 rounded-3xl border border-charcoal/10 bg-cream p-6 shadow-[0_12px_30px_-20px_rgba(52,43,41,0.16)] sm:flex-row sm:items-center sm:p-7"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-peach/55 font-mono text-xs font-bold text-charcoal">
                  {idx === 0 ? (
                    <GraduationCap className="h-5 w-5 text-terracotta" />
                  ) : (
                    edu.level
                  )}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-xl font-semibold text-charcoal sm:text-2xl">
                      {edu.degree}
                    </h3>
                    {edu.period && (
                      <span className="rounded-full bg-sand/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-charcoal-soft">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-charcoal-soft">
                    {edu.institution}
                  </p>
                  {edu.note && (
                    <p className="mt-1.5 text-xs text-charcoal-muted">
                      {edu.note}
                    </p>
                  )}
                </div>
              </div>

              <div className="shrink-0 rounded-2xl border border-terracotta/20 bg-ivory px-5 py-3 text-left sm:text-right">
                <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted">
                  {edu.scoreLabel}
                </p>
                <p className="font-serif text-2xl font-semibold text-terracotta">
                  {edu.score}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
