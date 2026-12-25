"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/education";

export function Education() {
  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] bg-surface py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
            05 // Education
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
            Academic foundation.
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-surface-elevated p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ember/30 bg-ember/10 font-mono text-xs font-semibold text-ember-bright">
                  {idx === 0 ? <GraduationCap className="h-5 w-5" /> : edu.level}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-xl font-semibold text-cream">
                      {edu.degree}
                    </h3>
                    {edu.period && (
                      <span className="rounded border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                        {edu.period}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-text-secondary">
                    {edu.institution}
                  </p>
                  {edu.note && (
                    <p className="mt-1 text-xs text-text-muted">{edu.note}</p>
                  )}
                </div>
              </div>

              <div className="shrink-0 rounded-lg border border-white/10 bg-bg/80 px-5 py-2.5 text-left sm:text-right">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-text-muted">
                  {edu.scoreLabel}
                </p>
                <p className="font-display text-2xl font-semibold text-ember-bright">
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
