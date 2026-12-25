"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const current =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-green">
          02 · Skills &amp; Technologies
        </p>

        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-8 flex flex-wrap items-baseline gap-x-9 gap-y-4 border-b border-white/15 pb-5"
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
                className={`font-display text-2xl font-bold tracking-tight transition-colors sm:text-3xl ${
                  active ? "text-cyber-yellow" : "text-white/40 hover:text-white"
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
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="mt-8 max-w-4xl"
          >
            <p className="text-base leading-relaxed text-ink-secondary">
              {current.summary}
            </p>

            <div className="mt-10 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              {current.items.map((skill) => (
                <div
                  key={skill.name}
                  className="border-b border-white/15 pb-4 transition-colors hover:border-cyber-yellow"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-lg font-semibold text-white">
                      {skill.name}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        skill.tag === "Core"
                          ? "text-cyber-yellow"
                          : skill.tag === "Production"
                            ? "text-cyber-green"
                            : "text-ink-muted"
                      }`}
                    >
                      {skill.tag}
                    </span>
                  </div>
                  {skill.note && (
                    <p className="mt-1.5 text-sm text-ink-muted">{skill.note}</p>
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
