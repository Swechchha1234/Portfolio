"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const current =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative bg-bg py-24 sm:py-32">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
              02 // Technical Stack
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-5xl">
              Production stack &amp; active growth.
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-text-muted sm:text-right">
            Transparent classification — no fabricated percentages or skill bars.
          </p>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`rounded-lg px-4 py-2 font-mono text-xs font-medium tracking-wide transition-all ${
                  isActive
                    ? "border border-ember/50 bg-ember/15 text-cream"
                    : "border border-transparent bg-white/[0.025] text-text-secondary hover:border-white/15 hover:text-cream"
                }`}
              >
                {category.label}
                <span className="ml-2 text-[10px] text-ember-bright/80">
                  {category.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Panel */}
        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-surface p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
            >
              <div className="flex flex-col gap-3 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    {current.label}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-sm text-text-secondary">
                    {current.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-ember" />
                    Core
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-cream/60" />
                    Production
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-peach/65" />
                    Exploring
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {current.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.025 }}
                    className="group rounded-xl border border-white/[0.07] bg-bg/80 p-4 transition-all hover:border-ember/40 hover:bg-surface-elevated"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-cream transition-colors group-hover:text-ember-bright">
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span
                          className={`shrink-0 rounded px-2 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-wider ${
                            skill.tag === "Core"
                              ? "border border-ember/35 bg-ember/12 text-ember-bright"
                              : skill.tag === "Production"
                                ? "border border-white/12 bg-white/[0.04] text-text-secondary"
                                : "border border-peach/25 bg-peach/[0.08] text-peach"
                          }`}
                        >
                          {skill.tag}
                        </span>
                      )}
                    </div>
                    {skill.note && (
                      <p className="mt-2 text-xs leading-relaxed text-text-muted">
                        {skill.note}
                      </p>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
