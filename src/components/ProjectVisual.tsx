"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visualType === "axipays") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#100d0d] p-6">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-ember/20 blur-3xl" />

        <div className="relative w-full max-w-[440px] rounded-xl border border-white/12 bg-[#161312]/95 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-ember shadow-[0_0_8px_#e25b38]" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cream">
                Axipays Console
              </span>
            </div>
            <span className="rounded border border-ember/30 bg-ember/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ember-bright">
              Fintech
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 space-y-1 rounded-lg border border-white/[0.06] bg-black/35 p-2">
              {["Overview", "Onboarding", "Transactions", "Reports"].map((nav, i) => (
                <div
                  key={nav}
                  className={`rounded px-2 py-1.5 font-mono text-[9.5px] ${
                    i === 2
                      ? "bg-ember/20 text-ember-bright border border-ember/30"
                      : "text-text-muted"
                  }`}
                >
                  {nav}
                </div>
              ))}
            </div>

            <div className="col-span-8 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                  <p className="font-mono text-[8.5px] uppercase text-text-muted">Module</p>
                  <p className="mt-1 font-display text-[11px] font-semibold text-cream">
                    Live Monitoring
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                  <p className="font-mono text-[8.5px] uppercase text-text-muted">API Layer</p>
                  <p className="mt-1 font-mono text-[10px] font-semibold text-ember-bright">
                    Real-Time REST
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-white/[0.07] bg-black/30 p-2.5">
                <div className="mb-2 flex items-center justify-between font-mono text-[8.5px] text-text-muted">
                  <span>FLOW ACTIVITY</span>
                  <span className="text-ember-bright">SYNC</span>
                </div>
                <div className="flex h-12 items-end gap-1.5">
                  {[30, 52, 46, 74, 58, 88, 72, 92, 66, 84].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t-[2px]"
                      style={{
                        height: `${h}%`,
                        background:
                          i % 2 === 0
                            ? "linear-gradient(to top, #b75c43, #ff7a45)"
                            : "rgba(247,241,234,0.16)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "centpays") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0f0c0c] p-6">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-terracotta/22 blur-3xl" />

        <div className="relative grid w-full max-w-[440px] grid-cols-12 gap-3 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="col-span-7 rounded-xl border border-white/12 bg-[#161312]/95 p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-cream">
                Centpays
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-ember anim-ember-pulse" />
            </div>
            <p className="font-display text-lg font-medium leading-tight text-cream">
              Payment gateway &amp; merchant ops
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-white/[0.06] bg-black/35 p-2.5">
                <p className="font-mono text-[8.5px] uppercase text-text-muted">Surface</p>
                <p className="mt-0.5 font-mono text-[10px] text-cream">Public + Portal</p>
              </div>
              <div className="rounded-lg border border-white/[0.06] bg-black/35 p-2.5">
                <p className="font-mono text-[8.5px] uppercase text-text-muted">Status</p>
                <p className="mt-0.5 font-mono text-[10px] text-ember-bright">Live</p>
              </div>
            </div>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-terracotta to-ember-bright" />
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-2 rounded-xl border border-white/10 bg-black/50 p-3.5 shadow-xl">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-ember-bright">
              Modules
            </p>
            {["Onboarding", "Transactions", "API Layer", "Reporting"].map((item, idx) => (
              <div
                key={item}
                className={`flex items-center justify-between rounded-md px-2.5 py-1.5 font-mono text-[9.5px] ${
                  idx === 1
                    ? "border border-ember/35 bg-ember/15 text-cream"
                    : "bg-white/[0.03] text-text-secondary"
                }`}
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-current opacity-80" />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "dianapps") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0e0c0c] p-6">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-55" />
        <div className="relative w-full max-w-[440px] rounded-xl border border-white/12 bg-[#161312]/95 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-ember" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/12" />
            </div>
            <span className="font-mono text-[9px] tracking-wider text-text-muted">
              dianapps.com
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <span className="inline-block rounded border border-ember/30 bg-ember/10 px-2 py-0.5 font-mono text-[9px] uppercase text-ember-bright">
                Strapi + GraphQL
              </span>
              <p className="font-display text-lg font-medium leading-[1.15] text-cream">
                Headless digital presence at scale
              </p>
              <div className="h-1 w-11/12 rounded-full bg-white/10" />
              <div className="h-1 w-3/4 rounded-full bg-white/10" />
              <div className="flex gap-2 pt-1">
                <span className="rounded bg-ember px-2.5 py-1 font-mono text-[9px] font-semibold text-white">
                  Case Studies
                </span>
                <span className="rounded border border-white/15 px-2.5 py-1 font-mono text-[9px] text-text-secondary">
                  Services
                </span>
              </div>
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2">
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2.5">
                <span className="font-mono text-[9px] text-ember-bright">CMS</span>
                <p className="mt-1 font-display text-[10px] text-cream">Modular Blocks</p>
              </div>
              <div className="rounded-lg border border-white/[0.07] bg-black/45 p-2.5">
                <span className="font-mono text-[9px] text-peach">SSR</span>
                <p className="mt-1 font-display text-[10px] text-cream">Next.js + AWS</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "loveya") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#100c0b] p-6">
        <div className="cyber-grid pointer-events-none absolute inset-0 opacity-55" />
        <div className="pointer-events-none absolute right-0 top-0 h-36 w-36 rounded-full bg-ember/18 blur-3xl" />

        <div className="relative grid w-full max-w-[440px] grid-cols-12 gap-3 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="col-span-7 rounded-xl border border-white/12 bg-[#161312]/95 p-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-cream">
                Loveya<span className="text-ember">.</span>
              </span>
              <span className="font-mono text-[9px] uppercase text-text-muted">SaaS</span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {["Storefront", "Live Cart", "Orders", "Checkout"].map((card, i) => (
                <div
                  key={card}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5"
                >
                  <div
                    className="mb-1.5 h-1.5 w-6 rounded-full"
                    style={{
                      backgroundColor: i % 2 === 0 ? "#E25B38" : "rgba(247,241,234,0.28)",
                    }}
                  />
                  <p className="font-mono text-[9px] text-text-secondary">{card}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-xl border border-ember/25 bg-[#1b1412] p-3.5 shadow-2xl">
            <div>
              <span className="font-mono text-[8.5px] uppercase tracking-wider text-ember-bright">
                Stripe Flow
              </span>
              <p className="mt-1.5 font-display text-sm font-medium text-cream">
                End-to-end payments
              </p>
            </div>
            <div className="space-y-1.5 font-mono text-[9px]">
              <div className="flex justify-between border-b border-white/[0.08] pb-1">
                <span className="text-text-muted">DB</span>
                <span className="text-cream">MongoDB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Runtime</span>
                <span className="text-ember-bright">Next.js</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0e0c0c] p-6">
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative w-full max-w-[440px] rounded-xl border border-white/12 bg-[#161312]/95 p-4 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-display text-base font-semibold tracking-tight text-cream">
            GetFit<span className="text-ember">Mantra</span>
          </span>
          <span className="rounded border border-ember/35 bg-ember/12 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-ember-bright">
            In Progress
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/[0.07] bg-black/45 p-3">
            <p className="font-mono text-[8.5px] uppercase tracking-wider text-ember-bright">
              Commerce
            </p>
            <p className="my-2 font-display text-sm font-medium leading-snug text-cream">
              Built end to end in React.js
            </p>
            <span className="w-fit rounded bg-ember px-2 py-1 font-mono text-[8.5px] font-semibold text-white">
              FREELANCE
            </span>
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2">
            {["Catalog", "Filters", "Cart Drawer", "Responsive"].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-2.5"
              >
                <span className="block h-1.5 w-1.5 rounded-full bg-ember/80" />
                <p className="mt-2 font-mono text-[9.5px] text-cream">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
