"use client";

import { useState } from "react";
import { Mail, MapPin, Download, Linkedin, Github, Briefcase, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HiringForm } from "@/components/HiringForm";
import { FreelanceForm } from "@/components/FreelanceForm";

export function Contact() {
  const [activeTab, setActiveTab] = useState<"hiring" | "freelance">("hiring");

  return (
    <section id="contact" className="relative bg-bg py-24 sm:py-32">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-45" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
              07 // Contact
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-cream sm:text-5xl">
              Let&apos;s build something built to last.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
              Hiring a full-stack engineer or scoping a product, API, or AI
              workflow? Choose the relevant inquiry track below.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-surface p-4 transition-colors hover:border-ember/45"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-ember/30 bg-ember/10 text-ember-bright">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-text-muted">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-cream">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-xl border border-white/[0.08] bg-surface p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-cream">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-text-muted">
                    Location
                  </p>
                  <p className="text-sm font-medium text-cream">
                    India · Remote &amp; Global Friendly
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-surface px-4 py-2.5 font-mono text-[11px] font-medium text-cream transition-colors hover:border-ember/50 hover:text-ember-bright"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-surface px-4 py-2.5 font-mono text-[11px] font-medium text-cream transition-colors hover:border-ember/50 hover:text-ember-bright"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-lg border border-ember/40 bg-ember/12 px-4 py-2.5 font-mono text-[11px] font-medium text-ember-bright transition-colors hover:bg-ember hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-surface p-5 sm:p-8">
              <div
                role="tablist"
                aria-label="Contact inquiry type"
                className="mb-6 grid grid-cols-2 gap-2 rounded-xl border border-white/[0.07] bg-bg p-1.5"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === "hiring"}
                  onClick={() => setActiveTab("hiring")}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 font-mono text-xs font-medium transition-all ${
                    activeTab === "hiring"
                      ? "bg-white/[0.09] text-cream"
                      : "text-text-muted hover:text-cream"
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5 shrink-0 text-ember-bright" />
                  <span>Full-Time Hiring</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === "freelance"}
                  onClick={() => setActiveTab("freelance")}
                  className={`flex items-center justify-center gap-2 rounded-lg px-3 py-2.5 font-mono text-xs font-medium transition-all ${
                    activeTab === "freelance"
                      ? "bg-ember text-white"
                      : "text-text-muted hover:text-cream"
                  }`}
                >
                  <Terminal className="h-3.5 w-3.5 shrink-0" />
                  <span>Freelance Project</span>
                </button>
              </div>

              {activeTab === "hiring" ? (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    Looking to Hire a Developer?
                  </h3>
                  <p className="mb-6 mt-1 text-xs text-text-muted sm:text-sm">
                    Share role details, team context, and work arrangement.
                  </p>
                  <HiringForm />
                </div>
              ) : (
                <div>
                  <h3 className="font-display text-2xl font-semibold text-cream">
                    Have a Project in Mind?
                  </h3>
                  <p className="mb-6 mt-1 text-xs text-text-muted sm:text-sm">
                    Scope a web application, API build, AI chatbot, or RAG workflow.
                  </p>
                  <FreelanceForm />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
