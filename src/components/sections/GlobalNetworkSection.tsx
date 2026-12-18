"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import { Globe2, MapPin, UserCheck } from "lucide-react";
import { GLOBAL_HUBS } from "@/lib/data";
import { asset } from "@/lib/utils";

const GlobalSourcingGlobe3D = dynamic(
  () =>
    import("@/components/three/GlobalSourcingGlobe3D").then(
      (m) => m.GlobalSourcingGlobe3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center sm:h-[400px] lg:h-[460px]">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#14100c]/15 border-t-[#7e5b24]" />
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
              On-ground partners across eight nations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
            Rather than relying on distant brokers, Amuse Group places dedicated specialists directly at quarries, kilns, and millworks across India, China, Italy, Spain, Greece, Turkey, Oman, and Malaysia — inspecting every block and batch before dispatch.
          </p>
        </div>

        <div className="surface-gallery gallery-card-elevated mt-8 grid min-w-0 grid-cols-1 gap-7 overflow-hidden rounded-2xl p-5 sm:rounded-3xl sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-9">
          {/* Interactive 3D Realistic Blue & Green Earth Globe */}
          <div className="min-w-0 rounded-2xl border border-[#14100c]/8 bg-white p-3 lg:col-span-6">
            <GlobalSourcingGlobe3D activeHub={activeHub} onSelectHub={setActiveHub} />
            <p className="pb-1.5 text-center text-xs text-[#645c53]">
              Drag to orbit or scroll/pinch to zoom · Choose a country tab to trace our direct sourcing arc to India.
            </p>
          </div>

          {/* Wooden Veneer Country Tabs + Active On-Ground Team Panel */}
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
                className="surface-stone mt-6 rounded-2xl border border-[#14100c]/8 p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/28 bg-white text-[#7e5b24]">
                    <Globe2 size={19} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                      {activeHub.role}
                    </p>
                    <h3 className="mt-0.5 font-display text-3xl font-semibold text-[#14100c]">
                      {activeHub.country}
                    </h3>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4a433c]">{activeHub.focus}</p>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {activeHub.members.map((m) => (
                    <div
                      key={m.name}
                      className="flex items-center gap-3.5 rounded-xl border border-[#14100c]/8 bg-white p-3 shadow-[0_6px_18px_-14px_rgba(20,15,10,0.2)]"
                    >
                      {m.photo ? (
                        <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#7e5b24]/35 bg-[#f3f0ea]">
                          <img
                            src={asset(m.photo)}
                            alt={`${m.name} — ${m.title}`}
                            width={56}
                            height={56}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#14100c]/10 bg-[#f5f2ed] text-[#7e5b24]">
                          {activeHub.id === "india" ? (
                            <MapPin size={19} strokeWidth={1.7} aria-hidden="true" />
                          ) : (
                            <UserCheck size={19} strokeWidth={1.7} aria-hidden="true" />
                          )}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug text-[#14100c]">{m.name}</p>
                        <p className="text-xs text-[#645c53]">{m.title}</p>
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
