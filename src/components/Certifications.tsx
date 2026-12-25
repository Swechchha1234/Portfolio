"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS, type CertificationItem } from "@/data/education";

interface CertificationsProps {
  onSelectCertificate: (cert: CertificationItem) => void;
}

export function Certifications({ onSelectCertificate }: CertificationsProps) {
  return (
    <section id="certifications" className="relative z-20 px-6 pb-28 pt-4 sm:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
          06 — Certifications
        </p>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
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
                <h3 className="font-display text-2xl font-medium text-ink transition-colors group-hover:text-accent">
                  {cert.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {cert.issuer} · {cert.platform}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors group-hover:text-accent">
                Preview
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
