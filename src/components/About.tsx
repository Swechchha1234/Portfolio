"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          01 — About
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mt-6 max-w-3xl font-display text-3xl font-medium leading-[1.14] tracking-[-0.03em] text-ink sm:text-5xl"
        >
          Production software engineered with clarity — from API architecture to
          refined interfaces.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="mt-12 grid max-w-3xl gap-8 md:grid-cols-2"
        >
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {PROFILE.aboutIntro}
          </p>
          <p className="text-sm leading-relaxed text-ink-secondary sm:text-base">
            {PROFILE.aboutStory}
          </p>
        </motion.div>

        <div className="mt-20 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-white/10 pt-10 md:grid-cols-4">
          {PROFILE.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
            >
              <p className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
                {item.value}
              </p>
              <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-accent">
                {item.label}
              </p>
              <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
