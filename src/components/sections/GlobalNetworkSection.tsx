"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, MapPin, Building2 } from "lucide-react";
import { GLOBAL_HUBS } from "@/lib/data";

const GlobalSourcingGlobe3D = dynamic(
  () =>
    import("@/components/three/GlobalSourcingGlobe3D").then(
      (m) => m.GlobalSourcingGlobe3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center sm:h-[400px] lg:h-[460px]">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#14100c]/15 border-t-[#b88424]" />
      </div>
    ),
  }
);

export function GlobalNetworkSection() {
  const [activeHub, setActiveHub] = useState(GLOBAL_HUBS[0]);

  return (
    <section id="global-network" className="relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Today &amp; tomorrow · Global sourcing footprint</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.05rem,4vw,3.45rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14100c]">
              On-ground operations across eight nations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
            Rather than relying on distant brokers, Amuse Group operates dedicated sourcing desks directly at quarries, kilns, and millwork plants across India, China, Italy, Spain, Greece, Turkey, Oman, and Malaysia.
          </p>
        </div>

        <div className="surface-gallery gallery-card-elevated mt-8 grid min-w-0 grid-cols-1 gap-7 overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-9">
          {/* Interactive 3D Amuse Logo Golden & Midnight-Navy Globe */}
          <div className="min-w-0 rounded-2xl border border-[#c59638]/20 bg-white p-3 lg:col-span-6">
            <GlobalSourcingGlobe3D activeHub={activeHub} onSelectHub={setActiveHub} />
            <p className="pb-1.5 text-center text-xs text-[#645c53]">
              Drag to orbit or scroll/pinch to zoom · Choose a country tab to trace our direct sourcing arc.
            </p>
          </div>

          {/* Country Selector Tabs + Location & Operational Details (Zero personal info) */}
          <div className="min-w-0 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Global sourcing hubs"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
            >
              {GLOBAL_HUBS.map((hub) => {
                const isSel = hub.id === activeHub.id;
                const shortName = hub.id === "se-asia" ? "Malaysia" : hub.country;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    data-active={isSel ? "true" : "false"}
                    onClick={() => setActiveHub(hub)}
                    className="wood-tab-3d flex items-center justify-center whitespace-nowrap rounded-xl px-2.5 py-2.5 text-center text-xs font-semibold sm:text-sm"
                  >
                    {shortName}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeHub.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-stone mt-6 rounded-2xl border border-[#c59638]/20 p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#b88424]/35 bg-white text-[#946819]">
                    <Globe2 size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
                      {activeHub.role}
                    </p>
                    <h3 className="mt-0.5 font-display text-3xl font-semibold text-[#14100c]">
                      {activeHub.country}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4a433c]">{activeHub.focus}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activeHub.operations.map((op, i) => (
                    <div
                      key={op.title}
                      className="flex items-start gap-3.5 rounded-xl border border-[#c59638]/18 bg-white p-4 shadow-[0_6px_18px_-14px_rgba(92,66,18,0.22)]"
                    >
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c59638]/28 bg-[#faf5ea] text-[#946819]">
                        {i === 0 ? (
                          <MapPin size={17} strokeWidth={1.75} aria-hidden="true" />
                        ) : (
                          <Building2 size={17} strokeWidth={1.75} aria-hidden="true" />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-[#14100c]">{op.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#574f47]">{op.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
