"use client";

import { motion } from "framer-motion";
import { Award, ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/education";

interface CertificationsProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

export function Certifications({ onSelectCertificate }: CertificationsProps) {
  return (
    <section
      id="certifications"
      className="relative border-b border-white/[0.06] bg-surface pb-24 pt-4 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-60">
        <div className="border-t border-white/[0.07] pt-16">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-ember-bright">
            06 // Certifications
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-cream sm:text-4xl">
            Verified credentials.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.07 }}
              className="group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-surface-elevated p-6 transition-all hover:border-ember/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ember/30 bg-ember/10 text-ember-bright">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                    {cert.platform}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-cream transition-colors group-hover:text-ember-bright">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-ember-bright">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                  Drawer preview
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-bg px-3.5 py-2 font-mono text-[11px] font-medium text-cream transition-colors hover:border-ember hover:bg-ember hover:text-white"
                >
                  View Certificate
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
