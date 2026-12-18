"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Factory, Hammer, Gauge, Check, MapPin } from "lucide-react";
import { FACTORIES } from "@/lib/data";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";
import { asset } from "@/lib/utils";

const FACTORY_ICONS = [Factory, Hammer, Gauge];

export function FactoriesSection() {
  const [activeId, setActiveId] = useState(FACTORIES[0].id);
  const current = FACTORIES.find((f) => f.id === activeId) ?? FACTORIES[0];

  return (
    <section id="factories" className="surface-band relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="eyebrow-label">Workforce, factories &amp; machinery</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.05rem,3.9vw,3.3rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14100c]">
              Strength behind the stone &amp; timber
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4a433c] sm:text-base">
              Owned &amp; dedicated manufacturing power in China and Chittorgarh, Rajasthan — backed by laser-guided on-site floor screeding technology for flawless execution at scale.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Amuse Group factories and machinery"
            className="surface-stone inline-flex shrink-0 flex-wrap gap-2 rounded-2xl border border-[#14100c]/10 p-2 lg:flex-nowrap"
          >
            {FACTORIES.map((fac, idx) => {
              const Icon = FACTORY_ICONS[idx];
              const isSel = fac.id === current.id;
              return (
                <button
                  key={fac.id}
                  type="button"
                  role="tab"
                  aria-selected={isSel}
                  data-active={isSel ? "true" : "false"}
                  onClick={() => setActiveId(fac.id)}
                  className="wood-tab-3d inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{fac.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              className="surface-gallery gallery-card-elevated grid gap-8 rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#7e5b24]/25 bg-[#f7f2e8] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7e5b24]">
                  {current.badge}
                </span>
                <h3 className="mt-3.5 font-display text-3xl font-semibold text-[#14100c] sm:text-4xl">
                  {current.title}
                </h3>
                <p className="mt-2 flex items-center gap-2 text-xs font-medium text-[#645c53]">
                  <MapPin size={14} className="text-[#7e5b24]" aria-hidden="true" />
                  <span>{current.location}</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
                  {current.description}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {current.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#261f19]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/30 bg-[#f7f2e8] text-[#7e5b24]">
                        <Check size={11} strokeWidth={2.75} aria-hidden="true" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                {current.id === "clapa" && (
                  <div className="mt-6 grid grid-cols-3 gap-2.5">
                    {[
                      { v: "100 m²/h", k: "Continuous rate" },
                      { v: "30 min", k: "Operator training" },
                      { v: "10–20 m", k: "Laser span" },
                    ].map((stat) => (
                      <div
                        key={stat.k}
                        className="surface-stone rounded-xl border border-[#14100c]/8 p-3 text-center"
                      >
                        <p className="font-display text-xl font-semibold text-[#14100c]">{stat.v}</p>
                        <p className="mt-0.5 text-[11px] text-[#574f47]">{stat.k}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-12 lg:col-span-7">
                <TiltWoodCard className="p-2 sm:col-span-8">
                  <img
                    src={asset(current.image)}
                    alt={current.title}
                    width={900}
                    height={640}
                    loading="lazy"
                    className={
                      current.id === "clapa"
                        ? "aspect-[4/3] w-full rounded-xl bg-[#f3f0ea] object-contain p-4"
                        : "aspect-[4/3] w-full rounded-xl object-cover"
                    }
                  />
                </TiltWoodCard>
                <TiltWoodCard className="p-2 sm:col-span-4">
                  <img
                    src={asset(current.secondaryImage)}
                    alt={`${current.title} — facility operations`}
                    width={480}
                    height={640}
                    loading="lazy"
                    className="aspect-[4/3] h-full w-full rounded-xl object-cover sm:aspect-auto"
                  />
                </TiltWoodCard>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
