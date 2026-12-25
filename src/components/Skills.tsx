"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

const CATEGORY_COLORS = [
  "text-red-accent",
  "text-blue-accent",
  "text-green-accent",
  "text-red-accent",
  "text-blue-accent",
];

export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const currentIdx = SKILL_CATEGORIES.findIndex((c) => c.id === activeId);
  const current = SKILL_CATEGORIES[currentIdx] ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-blue-accent">
          02 — Technical Stack
        </p>

        {/* Borderless typographic category switcher */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap items-baseline gap-x-8 gap-y-4 border-b border-white/10 pb-6"
        >
          {SKILL_CATEGORIES.map((category, idx) => {
            const active = category.id === activeId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(category.id)}
                className={`font-display text-2xl font-bold tracking-tight transition-all sm:text-4xl ${
                  active
                    ? CATEGORY_COLORS[idx % CATEGORY_COLORS.length]
                    : "text-white/28 hover:text-white/75"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-10"
          >
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
              {current.summary}
            </p>

            {/* Open borderless typographic rows */}
            <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {current.items.map((skill) => (
                <div
                  key={skill.name}
                  className="group border-b border-white/10 pb-4 transition-colors hover:border-white/40"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-white">
                      {skill.name}
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                        skill.tag === "Core"
                          ? "text-red-accent"
                          : skill.tag === "Production"
                            ? "text-blue-accent"
                            : "text-green-accent"
                      }`}
                    >
                      {skill.tag}
                    </span>
                  </div>
                  {skill.note && (
                    <p className="mt-1 text-xs text-ink-muted">{skill.note}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
