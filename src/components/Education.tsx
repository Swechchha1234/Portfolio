"use client";

import { motion } from "framer-motion";
import { EDUCATION } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-32">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-yellow">
          05 · Education
        </p>

        <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
            >
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-cyber-green md:col-span-2">
                {edu.level}
                {edu.period ? ` · ${edu.period}` : ""}
              </span>
              <div className="md:col-span-7">
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-base text-ink-secondary">{edu.institution}</p>
              </div>
              <div className="md:col-span-3 md:text-right">
                <p className="font-display text-3xl font-bold text-cyber-yellow">
                  {edu.score}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-white">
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
