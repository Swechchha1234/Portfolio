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
      className="relative border-b border-charcoal/8 bg-ivory/75 pb-24 pt-6 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:pr-56">
        <div className="border-t border-charcoal/10 pt-16">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-terracotta">
            06 · Certifications
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
            Verified credentials.
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group flex flex-col justify-between rounded-3xl border border-charcoal/10 bg-cream p-6 shadow-[0_12px_32px_-20px_rgba(52,43,41,0.16)] transition-all hover:-translate-y-1 hover:border-terracotta/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-charcoal text-peach">
                    <Award className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-peach/45 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                    {cert.platform}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal transition-colors group-hover:text-terracotta sm:text-2xl">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-terracotta">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-charcoal-soft sm:text-sm">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-charcoal/8 pt-4">
                <span className="font-mono text-[10px] text-charcoal-muted">
                  Opens in side drawer
                </span>
                <button
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ivory px-4 py-2 text-xs font-semibold text-charcoal transition-colors hover:bg-terracotta hover:text-cream"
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
