"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/data/skills";

export function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);
  const current =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section id="skills" className="relative bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              02 · Skills &amp; Stack
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
              Tools I ship with — and grow into.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-charcoal-muted sm:text-right">
            No arbitrary percentages — just honest labels showing what I use in
            production and what I&apos;m actively building with.
          </p>
        </div>

        {/* Category selector pills */}
        <div
          role="tablist"
          aria-label="Skill categories"
          className="mt-10 flex flex-wrap gap-2.5"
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
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-charcoal text-cream shadow-md"
                    : "border border-charcoal/12 bg-ivory/80 text-charcoal-soft hover:border-terracotta/40 hover:text-charcoal"
                }`}
              >
                {category.label}
                <span
                  className={`ml-2 font-mono text-[11px] ${
                    isActive ? "text-peach" : "text-charcoal-muted"
                  }`}
                >
                  {category.items.length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active category panel */}
        <div className="mt-8 rounded-[2rem] border border-charcoal/10 bg-ivory/75 p-6 shadow-[0_18px_45px_-28px_rgba(52,43,41,0.18)] sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: "easeOut" }}
            >
              <div className="flex flex-col gap-3 border-b border-charcoal/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                    {current.label}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-soft">
                    {current.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-wider">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/12 px-2.5 py-1 text-terracotta">
                    <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                    Core
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal/8 px-2.5 py-1 text-charcoal-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-charcoal-soft" />
                    Production
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/18 px-2.5 py-1 text-[#8E5929]">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                    Growing / Exploring
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {current.items.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.03 }}
                    className="group flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-cream p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-terracotta/40 hover:shadow-md"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-semibold text-charcoal transition-colors group-hover:text-terracotta">
                        {skill.name}
                      </span>
                      {skill.tag && (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-wide ${
                            skill.tag === "Core"
                              ? "bg-terracotta/14 text-terracotta"
                              : skill.tag === "Production"
                                ? "bg-charcoal/8 text-charcoal-soft"
                                : "bg-amber/20 text-[#8E5929]"
                          }`}
                        >
                          {skill.tag}
                        </span>
                      )}
                    </div>
                    {skill.note && (
                      <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">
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
