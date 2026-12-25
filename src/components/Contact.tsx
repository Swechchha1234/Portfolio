"use client";

import { useState } from "react";
import { Mail, MapPin, Download, Linkedin, Github, Briefcase, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { HiringForm } from "@/components/HiringForm";
import { FreelanceForm } from "@/components/FreelanceForm";

export function Contact() {
  const [activeTab, setActiveTab] = useState<"hiring" | "freelance">("hiring");

  return (
    <section id="contact" className="relative bg-cream py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left direct info & conversion messaging */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
              07 · Let&apos;s Connect
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-5xl">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-soft sm:text-base">
              Whether you&apos;re hiring a full-stack engineer for your team or
              scoping a website, SaaS build, or AI integration — choose the path
              that fits and drop me a note.
            </p>

            {/* Quick contact links */}
            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-ivory/80 p-4 transition-colors hover:border-terracotta/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-terracotta/14 text-terracotta">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted">
                    Email
                  </p>
                  <p className="truncate text-sm font-semibold text-charcoal">
                    {PROFILE.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-charcoal/10 bg-ivory/80 p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peach/60 text-charcoal">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-charcoal">
                    India (Remote &amp; Global Friendly)
                  </p>
                </div>
              </div>
            </div>

            {/* Social & Resume pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-cream px-4 py-2.5 text-xs font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-charcoal/15 bg-cream px-4 py-2.5 text-xs font-semibold text-charcoal transition-all hover:border-terracotta hover:text-terracotta"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.resumePath}
                download
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2.5 text-xs font-semibold text-cream transition-all hover:bg-terracotta"
              >
                <Download className="h-3.5 w-3.5" />
                Resume PDF
              </a>
            </div>
          </div>

          {/* Right Dual-Path Forms */}
          <div className="lg:col-span-7">
            <div className="rounded-[2rem] border border-charcoal/10 bg-ivory/85 p-5 shadow-[0_22px_55px_-28px_rgba(52,43,41,0.2)] sm:p-8">
              {/* Two clearly separated path tabs */}
              <div
                role="tablist"
                aria-label="Contact inquiry type"
                className="mb-6 grid grid-cols-2 gap-2 rounded-2xl border border-charcoal/10 bg-cream p-1.5"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === "hiring"}
                  onClick={() => setActiveTab("hiring")}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold transition-all sm:text-sm ${
                    activeTab === "hiring"
                      ? "bg-charcoal text-cream shadow-sm"
                      : "text-charcoal-soft hover:text-charcoal"
                  }`}
                >
                  <Briefcase className="h-4 w-4 shrink-0" />
                  <span>Full-Time Role</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={activeTab === "freelance"}
                  onClick={() => setActiveTab("freelance")}
                  className={`flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-xs font-semibold transition-all sm:text-sm ${
                    activeTab === "freelance"
                      ? "bg-terracotta text-cream shadow-sm"
                      : "text-charcoal-soft hover:text-charcoal"
                  }`}
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>Freelance Project</span>
                </button>
              </div>

              {activeTab === "hiring" ? (
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    Looking to Hire a Developer?
                  </h3>
                  <p className="mb-5 mt-1 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                    Share details about the role, team, and arrangement — I
                    respond promptly to hiring teams.
                  </p>
                  <HiringForm />
                </div>
              ) : (
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    Have a Project in Mind?
                  </h3>
                  <p className="mb-5 mt-1 text-xs leading-relaxed text-charcoal-muted sm:text-sm">
                    Tell me what you&apos;re building — from web apps and APIs to
                    AI chatbots and RAG workflows.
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
