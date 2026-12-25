"use client";

import type { ProjectItem } from "@/data/projects";

interface ProjectVisualProps {
  project: ProjectItem;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visualType === "axipays") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FBF0E4] via-[#F2D5C2] to-[#E7C2AE] p-6">
        <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-terracotta/15 blur-2xl" />
        <div className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-amber/20 blur-2xl" />

        <div className="relative w-full max-w-[440px] rounded-2xl border border-charcoal/10 bg-cream/95 p-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between border-b border-charcoal/8 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                Axipays Portal
              </span>
            </div>
            <span className="rounded-full bg-peach/70 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-charcoal">
              Fintech Admin
            </span>
          </div>

          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-4 space-y-1.5 rounded-xl bg-ivory p-2.5">
              {["Overview", "Onboarding", "Transactions", "Reports"].map((nav, i) => (
                <div
                  key={nav}
                  className={`rounded-lg px-2 py-1.5 text-[9.5px] font-medium ${
                    i === 2
                      ? "bg-terracotta text-cream"
                      : "text-charcoal-soft"
                  }`}
                >
                  {nav}
                </div>
              ))}
            </div>

            <div className="col-span-8 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-charcoal/8 bg-white p-2.5">
                  <p className="text-[8.5px] text-charcoal-muted">Module</p>
                  <p className="mt-0.5 font-mono text-[10px] font-semibold text-charcoal">
                    Live Monitoring
                  </p>
                </div>
                <div className="rounded-xl border border-charcoal/8 bg-white p-2.5">
                  <p className="text-[8.5px] text-charcoal-muted">API Layer</p>
                  <p className="mt-0.5 font-mono text-[10px] font-semibold text-terracotta">
                    Real-Time REST
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-charcoal/8 bg-white p-2.5">
                <div className="mb-1.5 flex items-center justify-between text-[8.5px] text-charcoal-muted">
                  <span>Transaction Activity</span>
                  <span className="font-mono text-terracotta">Live Stream</span>
                </div>
                <div className="flex h-12 items-end gap-1.5">
                  {[32, 54, 48, 72, 60, 88, 74, 90, 68, 82].map((h, i) => (
                    <span
                      key={i}
                      className="flex-1 rounded-t-sm"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i % 3 === 0 ? "#B7654D" : i % 3 === 1 ? "#DFA58D" : "#D4955F",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-ivory px-3 py-2 text-[9px]">
                <span className="font-medium text-charcoal">Merchant Onboarding</span>
                <span className="rounded-full bg-terracotta/15 px-2 py-0.5 font-mono font-semibold text-terracotta">
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "centpays") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7E8D8] via-[#F2D6C1] to-[#E8C5B0] p-6">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-terracotta/15 blur-2xl" />
        <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-amber/20 blur-2xl" />

        <div className="relative grid w-full max-w-[440px] grid-cols-12 gap-3 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="col-span-7 rounded-2xl border border-charcoal/10 bg-cream/95 p-4 shadow-lg backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-terracotta" />
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-charcoal">
                  Centpays
                </span>
              </div>
              <span className="rounded-full bg-peach/70 px-2 py-0.5 text-[9px] font-semibold text-charcoal">
                Gateway Live
              </span>
            </div>
            <p className="font-serif text-lg leading-tight text-charcoal">
              Global payment routing made simple
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-ivory p-2.5">
                <p className="text-[9px] text-charcoal-muted">Settlement</p>
                <p className="font-mono text-xs font-semibold text-charcoal">Real-time</p>
              </div>
              <div className="rounded-xl bg-ivory p-2.5">
                <p className="text-[9px] text-charcoal-muted">Status</p>
                <p className="font-mono text-xs font-semibold text-terracotta">Active</p>
              </div>
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5">
              {[38, 62, 54, 80, 68, 92, 76, 88].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i % 2 === 0 ? "#B7654D" : "#DFA58D",
                  }}
                />
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col gap-3">
            <div className="rounded-2xl border border-charcoal/10 bg-charcoal p-3.5 text-cream shadow-lg">
              <p className="font-mono text-[9px] uppercase tracking-wider text-peach">
                Merchant Portal
              </p>
              <div className="mt-2 space-y-2">
                {["Onboarding", "Transactions", "API Keys", "Reports"].map((item, idx) => (
                  <div
                    key={item}
                    className={`flex items-center justify-between rounded-lg px-2 py-1 text-[10px] ${
                      idx === 1 ? "bg-terracotta text-cream" : "bg-cream/10 text-cream/80"
                    }`}
                  >
                    <span>{item}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-charcoal/10 bg-cream/90 p-3 shadow-md">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-charcoal-muted">API Sync</span>
                <span className="font-mono font-semibold text-terracotta">200 OK</span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-sand">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-terracotta to-amber" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "dianapps") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF4E8] via-[#EFE3D4] to-[#E5D3C2] p-6">
        <div className="relative w-full max-w-[440px] rounded-2xl border border-charcoal/10 bg-cream p-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
          <div className="mb-3 flex items-center justify-between border-b border-charcoal/8 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-terracotta/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-sand" />
            </div>
            <span className="rounded-full bg-ivory px-2.5 py-0.5 font-mono text-[9px] text-charcoal-muted">
              dianapps.com
            </span>
          </div>
          <div className="grid grid-cols-12 gap-3">
            <div className="col-span-7 space-y-2.5">
              <span className="inline-block rounded-full bg-peach/70 px-2 py-0.5 font-mono text-[9px] font-medium text-charcoal">
                Strapi + GraphQL
              </span>
              <p className="font-serif text-xl leading-[1.1] text-charcoal">
                Digital products engineered to scale
              </p>
              <div className="h-1.5 w-11/12 rounded-full bg-sand" />
              <div className="h-1.5 w-3/4 rounded-full bg-sand" />
              <div className="flex gap-2 pt-1">
                <span className="rounded-full bg-terracotta px-3 py-1 text-[9px] font-semibold text-cream">
                  Case Studies
                </span>
                <span className="rounded-full border border-charcoal/15 px-3 py-1 text-[9px] font-semibold text-charcoal">
                  Services
                </span>
              </div>
            </div>
            <div className="col-span-5 grid grid-rows-2 gap-2">
              <div className="rounded-xl bg-gradient-to-br from-peach to-dusty-peach/70 p-2.5">
                <span className="font-mono text-[9px] font-semibold text-charcoal">CMS</span>
                <p className="mt-1 text-[10px] font-medium text-charcoal/80">
                  Modular Blocks
                </p>
              </div>
              <div className="rounded-xl bg-charcoal p-2.5 text-cream">
                <span className="font-mono text-[9px] text-amber">SSR</span>
                <p className="mt-1 text-[10px] font-medium">Next.js + SEO</p>
              </div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 border-t border-charcoal/8 pt-3">
            {["Web Engineering", "Mobile Apps", "Cloud & CI/CD"].map((s) => (
              <div key={s} className="rounded-lg bg-ivory px-2 py-1.5 text-[9px] font-medium text-charcoal-soft">
                {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (project.visualType === "loveya") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FDEFE2] via-[#F6D3BE] to-[#E9B79D] p-6">
        <div className="relative grid w-full max-w-[440px] grid-cols-12 gap-3 transition-transform duration-500 group-hover:-translate-y-1">
          <div className="col-span-7 rounded-2xl border border-charcoal/10 bg-cream/95 p-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-serif text-base font-semibold text-terracotta">Loveya</span>
              <span className="rounded-full bg-ivory px-2 py-0.5 font-mono text-[9px] text-charcoal-soft">
                SaaS Flow
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[
                { name: "Harvest Bowl", tone: "from-[#F2C5AE] to-[#DFA58D]" },
                { name: "Spice Kitchen", tone: "from-[#E8C39E] to-[#D4955F]" },
                { name: "Warm Bento", tone: "from-[#E8DED1] to-[#D2BFA8]" },
                { name: "Artisan Flatbread", tone: "from-[#F4D0BC] to-[#C97B60]" },
              ].map((dish) => (
                <div key={dish.name} className="overflow-hidden rounded-xl border border-charcoal/8 bg-white">
                  <div className={`h-10 bg-gradient-to-br ${dish.tone}`} />
                  <p className="px-2 py-1.5 text-[9px] font-semibold text-charcoal">{dish.name}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-charcoal p-4 text-cream shadow-xl">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-wider text-peach">
                Stripe Checkout
              </span>
              <p className="mt-2 font-serif text-lg leading-tight">Seamless order flow</p>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between border-b border-cream/15 pb-1.5 text-[10px]">
                <span className="text-cream/70">Cart synced</span>
                <span className="font-mono text-amber">MongoDB</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-cream/70">Payment</span>
                <span className="font-mono text-peach">Verified</span>
              </div>
              <div className="mt-2 rounded-full bg-terracotta py-1.5 text-center text-[10px] font-semibold text-cream">
                Complete Order
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFF6EC] via-[#F2E4D6] to-[#E5C8B5] p-6">
      <div className="relative w-full max-w-[440px] rounded-2xl border border-charcoal/10 bg-cream/95 p-4 shadow-xl transition-transform duration-500 group-hover:-translate-y-1">
        <div className="mb-3 flex items-center justify-between">
          <span className="font-serif text-lg font-semibold text-charcoal">
            GetFit<span className="text-terracotta">Mantra</span>
          </span>
          <span className="rounded-full bg-terracotta/15 px-2.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-terracotta">
            In Progress
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-5 flex flex-col justify-between rounded-xl bg-charcoal p-3.5 text-cream">
            <p className="font-mono text-[9px] uppercase tracking-wider text-peach">
              Fitness Store
            </p>
            <p className="my-2 font-serif text-base leading-snug">
              Move stronger, every day.
            </p>
            <span className="inline-block w-fit rounded-full bg-terracotta px-2.5 py-1 text-[9px] font-semibold">
              Shop Gear
            </span>
          </div>
          <div className="col-span-7 grid grid-cols-2 gap-2">
            {[
              { name: "Mobility Kit", price: "Gear", color: "bg-peach/60" },
              { name: "Training Mat", price: "Essentials", color: "bg-sand" },
              { name: "Protein Series", price: "Nutrition", color: "bg-amber/35" },
              { name: "Active Wear", price: "Apparel", color: "bg-dusty-peach/50" },
            ].map((item) => (
              <div key={item.name} className="rounded-xl border border-charcoal/8 bg-ivory p-2">
                <div className={`mb-1.5 h-8 rounded-lg ${item.color}`} />
                <p className="text-[10px] font-semibold text-charcoal">{item.name}</p>
                <p className="font-mono text-[8px] text-charcoal-muted">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
