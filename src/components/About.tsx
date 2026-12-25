"use client";

import { motion } from "framer-motion";
import { Compass, Layers, Cpu, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/data/profile";

const PILLAR_ICONS = [ShieldCheck, Layers, Compass, Cpu];

export function About() {
  return (
    <section
      id="about"
      className="relative border-y border-charcoal/8 bg-ivory/75 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Editorial lead */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              01 · About Me
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
              Engineering calm, reliable products from schema to pixel.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal-soft sm:text-lg">
              {PROFILE.aboutIntro}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
              {PROFILE.aboutStory}
            </p>
          </motion.div>

          {/* Highlight stat matrix */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {PROFILE.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group rounded-3xl border border-charcoal/10 bg-cream p-6 shadow-[0_12px_32px_-20px_rgba(52,43,41,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-terracotta/35"
              >
                <p className="font-serif text-3xl font-semibold text-terracotta sm:text-4xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-charcoal">
                  {item.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4 editorial pillars */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROFILE.pillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-2xl border border-charcoal/8 bg-cream/75 p-5 transition-colors hover:bg-cream"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-peach/55 text-terracotta">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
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
