"use client";

import { motion } from "framer-motion";
import { EDUCATION } from "@/data/education";

export function Education() {
  const colors = ["text-blue-accent", "text-red-accent", "text-green-accent"];

  return (
    <section id="education" className="relative z-20 px-6 py-28 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-blue-accent">
          05 — Education
        </p>

        <div className="mt-12 divide-y divide-white/12 border-y border-white/12">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
            >
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted md:col-span-2">
                {edu.level}
                {edu.period ? ` · ${edu.period}` : ""}
              </span>
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm text-ink-secondary">{edu.institution}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p
                  className={`font-display text-3xl font-bold ${
                    colors[idx % colors.length]
                  }`}
                >
                  {edu.score}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  {edu.scoreLabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
