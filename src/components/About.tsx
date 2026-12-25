"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export function About() {
  const accentColors = [
    "text-red-accent",
    "text-blue-accent",
    "text-green-accent",
    "text-white",
  ];

  return (
    <section id="about" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-red-accent">
          01 — About
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mt-6 max-w-4xl font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl"
        >
          Building <span className="text-red-accent">scalable</span> web systems,{" "}
          <span className="text-blue-accent">fluid</span> interfaces, and{" "}
          <span className="text-green-accent">intelligent</span> AI workflows.
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12 grid max-w-4xl gap-8 md:grid-cols-2"
        >
          <p className="text-base leading-relaxed text-ink-secondary">
            {PROFILE.aboutIntro}
          </p>
          <p className="text-base leading-relaxed text-ink-secondary">
            {PROFILE.aboutStory}
          </p>
        </motion.div>

        {/* Borderless metric strip */}
        <div className="mt-20 grid grid-cols-2 gap-y-10 gap-x-8 border-t border-white/10 pt-10 md:grid-cols-4">
          {PROFILE.highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <p
                className={`font-display text-4xl font-bold tracking-tight sm:text-5xl ${
                  accentColors[idx % accentColors.length]
                }`}
              >
                {item.value}
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white">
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
