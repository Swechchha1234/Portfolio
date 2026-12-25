"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const current =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          02 — Stack
        </p>

        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap items-baseline gap-x-9 gap-y-4 border-b border-white/10 pb-6"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = category.id === activeId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveId(category.id)}
                className={`font-display text-2xl font-medium tracking-tight transition-colors sm:text-4xl ${
                  active ? "text-ink" : "text-white/25 hover:text-white/70"
                }`}
              >
                {category.label}
                {active && <span className="ml-1 text-accent">.</span>}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="mt-10"
          >
            <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {current.summary}
            </p>

            <div className="mt-10 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {current.items.map((skill) => (
                <div
                  key={skill.name}
                  className="border-b border-white/10 pb-4 transition-colors hover:border-white/35"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-medium text-ink">
                      {skill.name}
                    </span>
                    <span
                      className={`font-mono text-[9.5px] uppercase tracking-[0.16em] ${
                        skill.tag === "Core"
                          ? "text-accent"
                          : skill.tag === "Production"
                            ? "text-ink-secondary"
                            : "text-steel"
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
