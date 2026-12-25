"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Layers, Compass, Cpu } from "lucide-react";
import { PROFILE } from "@/data/profile";

const PILLAR_ICONS = [ShieldCheck, Layers, Compass, Cpu];

export function About() {
  return (
    <section
      id="about"
      className="relative border-y border-white/[0.06] bg-surface py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
              01 // About
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-cream sm:text-5xl">
              Production systems, built with precision from schema to UI.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-text-secondary sm:text-lg">
              {PROFILE.aboutIntro}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
              {PROFILE.aboutStory}
            </p>
          </motion.div>

          {/* Architectural stat grid */}
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:col-span-6">
            {PROFILE.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="bg-surface-elevated p-6 transition-colors hover:bg-surface-soft sm:p-7"
              >
                <p className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-ember-bright">
                  {item.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Capabilities strip */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group rounded-xl border border-white/[0.07] bg-bg/60 p-5 transition-all hover:border-ember/35"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-ember-bright transition-colors group-hover:border-ember/40 group-hover:bg-ember/10">
                  <Icon className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-sm font-semibold text-cream">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-text-muted">
                  {pillar.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
