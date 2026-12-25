"use client";

import { motion } from "framer-motion";
import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section id="about" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-yellow">
          01 · About Me
        </p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-5xl"
        >
          Turning complex ideas into{" "}
          <span className="text-yg-gradient">fast, reliable</span> web products.
        </motion.h2>

        <div className="mt-10 grid max-w-4xl gap-8 md:grid-cols-2">
          <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
            {PROFILE.aboutIntro}
          </p>
          <p className="text-base leading-relaxed text-ink-secondary sm:text-[17px]">
            {PROFILE.aboutStory}
          </p>
        </div>

        <div className="mt-16 grid max-w-4xl grid-cols-2 gap-x-8 gap-y-10 border-t border-white/15 pt-10 md:grid-cols-4">
          {PROFILE.highlights.map((item, idx) => (
            <div key={item.label}>
              <p
                className={`font-display text-4xl font-bold sm:text-5xl ${
                  idx % 2 === 0 ? "text-cyber-yellow" : "text-cyber-green"
                }`}
              >
                {item.value}
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.14em] text-white">
                {item.label}
              </p>
              <p className="mt-1 text-sm text-ink-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
