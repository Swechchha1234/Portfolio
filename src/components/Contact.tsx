"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { downloadResume } from "@/lib/downloadResume";
import { HiringForm } from "@/components/HiringForm";
import { FreelanceForm } from "@/components/FreelanceForm";

export function Contact() {
  const [activeTab, setActiveTab] = useState<"hiring" | "freelance">("hiring");

  return (
    <section id="contact" className="section-scrim relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-yellow">
          08 · Contact
        </p>

        <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-6xl">
          Let&apos;s build something <span className="text-yg-gradient">remarkable</span>.
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Direct Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1.5 block font-display text-lg font-semibold text-white underline decoration-cyber-yellow underline-offset-4 transition-colors hover:text-cyber-green"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Phone
              </p>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="mt-1.5 block text-base font-medium text-ink-secondary transition-colors hover:text-cyber-yellow"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Location
              </p>
              <p className="mt-1.5 text-base text-ink-secondary">
                India · Remote &amp; Global Friendly
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-cyber-yellow"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white transition-colors hover:text-cyber-green"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyber-green transition-colors hover:text-cyber-yellow"
              >
                LeetCode ↗
              </a>
              <button
                type="button"
                onClick={() => downloadResume()}
                className="text-cyber-yellow transition-colors hover:text-cyber-green"
              >
                Resume ↓
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Contact inquiry path"
              className="mb-10 flex flex-wrap gap-8 border-b border-white/15 pb-4"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === "hiring"}
                onClick={() => setActiveTab("hiring")}
                className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                  activeTab === "hiring"
                    ? "text-cyber-yellow"
                    : "text-white/40 hover:text-white"
                }`}
              >
                Looking to Hire?
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === "freelance"}
                onClick={() => setActiveTab("freelance")}
                className={`font-display text-2xl font-bold tracking-tight transition-colors ${
                  activeTab === "freelance"
                    ? "text-cyber-green"
                    : "text-white/40 hover:text-white"
                }`}
              >
                Have a Project?
              </button>
            </div>

            {activeTab === "hiring" ? <HiringForm /> : <FreelanceForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
