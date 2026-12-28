"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type CertificationItem,
} from "@/data/education";

interface CertificationsProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

export function Certifications({ onSelectCertificate }: CertificationsProps) {
  return (
    <section id="certifications" className="section-scrim relative z-20 px-6 pb-28 pt-4 sm:px-10">
      <div className="mx-auto max-w-6xl lg:pr-44">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyber-green">
          06 · Certifications &amp; Achievements
        </p>

        <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => onSelectCertificate(cert)}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="group flex w-full flex-col justify-between gap-4 py-8 text-left transition-all hover:pl-3 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-2xl font-bold text-white transition-colors group-hover:text-cyber-yellow">
                    {cert.title}
                  </h3>
                  {cert.badgeLabel && (
                    <span className="rounded-full bg-cyber-yellow/15 px-3 py-0.5 text-xs font-bold text-cyber-yellow">
                      {cert.badgeLabel}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  {cert.issuer} · {cert.platform}
                  {cert.issueDate ? ` · ${cert.issueDate}` : ""}
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-cyber-green">
                View Certificate
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.button>
          ))}
        </div>

        {/* Highlighted Parade Achievement Callout */}
        {ACHIEVEMENTS.map((ach) => {
          const cert = CERTIFICATIONS.find((c) => c.id === ach.certificateId);
          return (
            <div
              key={ach.id}
              className="mt-10 flex flex-col justify-between gap-5 border-l-2 border-cyber-yellow pl-6 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyber-yellow">
                  Achievement · {ach.period}
                </p>
                <h4 className="mt-1 font-display text-xl font-bold text-white">
                  {ach.title} — {ach.organization}
                </h4>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
                  {ach.summary}
                </p>
              </div>
              {cert && (
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="shrink-0 rounded-full border border-cyber-yellow/50 px-5 py-2.5 text-xs font-bold text-cyber-yellow transition-colors hover:bg-cyber-yellow hover:text-[#060907]"
                >
                  Open Certificate PDF ↗
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
