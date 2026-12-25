"use client";

import { useState } from "react";
import { PROFILE } from "@/data/profile";
import { HiringForm } from "@/components/HiringForm";
import { FreelanceForm } from "@/components/FreelanceForm";

export function Contact() {
  const [activeTab, setActiveTab] = useState<"hiring" | "freelance">("hiring");

  return (
    <section id="contact" className="relative z-20 px-6 py-28 sm:px-10 sm:py-36">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          07 — Contact
        </p>

        <h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-6xl">
          Let&apos;s build something lasting<span className="text-accent">.</span>
        </h2>

        <div className="mt-16 grid gap-14 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Email
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-1.5 block font-display text-lg font-medium text-ink underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-accent hover:text-accent"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Location
              </p>
              <p className="mt-1.5 text-sm text-ink-secondary">
                India · Remote &amp; Global
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-2 font-mono text-[11px] uppercase tracking-[0.16em]">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary transition-colors hover:text-ink"
              >
                LinkedIn ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-secondary transition-colors hover:text-ink"
              >
                GitHub ↗
              </a>
              <a
                href={PROFILE.resumePath}
                download
                className="text-accent transition-opacity hover:opacity-75"
              >
                Resume ↓
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div
              role="tablist"
              aria-label="Contact inquiry path"
              className="mb-10 flex flex-wrap gap-8 border-b border-white/10 pb-4"
            >
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === "hiring"}
                onClick={() => setActiveTab("hiring")}
                className={`font-display text-2xl font-medium tracking-tight transition-colors ${
                  activeTab === "hiring"
                    ? "text-ink"
                    : "text-white/28 hover:text-white/70"
                }`}
              >
                Looking to Hire?{activeTab === "hiring" && <span className="text-accent">.</span>}
              </button>
              <button
                role="tab"
                type="button"
                aria-selected={activeTab === "freelance"}
                onClick={() => setActiveTab("freelance")}
                className={`font-display text-2xl font-medium tracking-tight transition-colors ${
                  activeTab === "freelance"
                    ? "text-ink"
                    : "text-white/28 hover:text-white/70"
                }`}
              >
                Have a Project?{activeTab === "freelance" && <span className="text-accent">.</span>}
              </button>
            </div>

            {activeTab === "hiring" ? <HiringForm /> : <FreelanceForm />}
          </div>
        </div>
      </div>
    </section>
  );
}
