"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanSearch,
  Wind,
  Scissors,
  Flame,
  Sparkles,
  PackageCheck,
  DoorOpen,
  Layers,
  Building2,
  Check,
  Rotate3d,
} from "lucide-react";
import {
  MARBLE_C2S_STEPS,
  DOOR_SPECS_TABS,
  FLOORING_TYPES,
  FACADE_TABS,
  type DivisionId,
} from "@/lib/data";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";
import { asset, cn } from "@/lib/utils";

const STEP_ICONS = [ScanSearch, Wind, Scissors, Flame, Sparkles, PackageCheck];

const FLOOR_SWATCHES = [
  { name: "Grey Oak", color: "#8d8a84", accent: "#6d6a64" },
  { name: "Rustic Brown", color: "#5e4a3d", accent: "#3f3026" },
  { name: "Natural Oak", color: "#9c7c57", accent: "#73583a" },
  { name: "Smoked Walnut", color: "#362216", accent: "#1e120b" },
];

export function CraftEngineeringSection() {
  const [marbleStep, setMarbleStep] = useState(0);
  const [pillarTab, setPillarTab] = useState<"doors" | "flooring" | "facades">("doors");
  const [doorSubTab, setDoorSubTab] = useState(DOOR_SPECS_TABS[0].id);
  const [facadeSubTab, setFacadeSubTab] = useState(FACADE_TABS[0].id);
  const [selectedSwatch, setSelectedSwatch] = useState(FLOOR_SWATCHES[2].name);

  const activeMarble = MARBLE_C2S_STEPS[marbleStep];
  const activeDoor = DOOR_SPECS_TABS.find((t) => t.id === doorSubTab) ?? DOOR_SPECS_TABS[0];
  const activeFacade = FACADE_TABS.find((t) => t.id === facadeSubTab) ?? FACADE_TABS[0];

  const jumpToTurntable = (id: DivisionId) => {
    window.dispatchEvent(new CustomEvent("amuse:select-division", { detail: id }));
    document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="engineering" className="surface-band relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* PART A: THE MARBLE JOURNEY — CUT-TO-SIZE (C2S) 6-STAGE FLOW */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">The marble journey · From quarry to tile</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.05rem,3.9vw,3.35rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14100c]">
              Precision Cut-to-Size (C2S) model
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
              Engineered to compress project timelines and eliminate site wastage. Using proactive block size verification and water-cooled CNC cutting, Botticino and exotic marble arrives calibrated and ready to lay.
            </p>
          </div>
          <div className="flex shrink-0">
            <button
              type="button"
              onClick={() => jumpToTurntable("marble")}
              className="wood-btn-secondary rounded-xl px-5 py-2.5 text-sm"
            >
              <Rotate3d size={16} aria-hidden="true" />
              <span>Inspect 3D marble rack</span>
            </button>
          </div>
        </div>

        {/* 6 Interactive Wooden Veneer Step Tabs */}
        <div className="mt-7">
          <div
            role="tablist"
            aria-label="Marble Cut-to-Size stages"
            className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {MARBLE_C2S_STEPS.map((st, idx) => {
              const active = idx === marbleStep;
              const Icon = STEP_ICONS[idx];
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  onClick={() => setMarbleStep(idx)}
                  className="wood-tab-3d flex flex-col items-start gap-2.5 rounded-xl p-3.5 text-left"
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-8 w-8 items-center justify-center rounded-lg border",
                        active
                          ? "border-[#7a5310]/32 bg-white/48 text-[#1a1104]"
                          : "border-[#b8892c]/32 bg-white/80 text-[#7d5614]"
                      )}
                    >
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <span
                      className={cn(
                        "font-display text-lg font-bold tabular-nums",
                        active ? "text-[#2b1a05]" : "text-[#8e6318]"
                      )}
                    >
                      {st.step}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[13.5px] font-semibold leading-tight">{st.title}</span>
                    <span
                      className={cn(
                        "mt-0.5 block text-[11px] leading-snug",
                        active ? "text-[#38240a] font-medium" : "text-[#5d4b31]"
                      )}
                    >
                      {st.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Detail Panel */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeMarble.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="surface-gallery gallery-card-elevated mt-6 grid gap-7 rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-[#7e5b24]/25 bg-[#f7f2e8] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7e5b24]">
                  Stage {activeMarble.step} of 06 · {activeMarble.metric}
                </p>
                <h3 className="mt-3.5 font-display text-3xl font-semibold text-[#14100c] sm:text-4xl">
                  {activeMarble.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#7e5b24]">
                  {activeMarble.subtitle}
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4a433c] sm:text-base">
                  {activeMarble.summary}
                </p>
                <div className="surface-stone mt-5 inline-flex items-center gap-3 rounded-xl border border-[#14100c]/8 px-4 py-3 text-xs text-[#261f19] sm:text-sm">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/30 bg-white text-[#7e5b24]">
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span>{activeMarble.detail}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                <figure className="overflow-hidden rounded-xl border border-[#14100c]/10 bg-[#f5f2ec]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#ece8e1]">
                    <img
                      src={asset(activeMarble.imagePrimary)}
                      alt={activeMarble.captionPrimary}
                      width={540}
                      height={405}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[#14100c]/8 px-3 py-2 text-[11px] leading-snug text-[#574f47]">
                    {activeMarble.captionPrimary}
                  </figcaption>
                </figure>
                <figure className="overflow-hidden rounded-xl border border-[#14100c]/10 bg-[#f5f2ec]">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#ece8e1]">
                    <img
                      src={asset(activeMarble.imageSecondary)}
                      alt={activeMarble.captionSecondary}
                      width={540}
                      height={405}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="border-t border-[#14100c]/8 px-3 py-2 text-[11px] leading-snug text-[#574f47]">
                    {activeMarble.captionSecondary}
                  </figcaption>
                </figure>
                <div className="surface-stone flex items-center justify-between rounded-xl border border-[#14100c]/8 px-4 py-2.5 text-xs text-[#574f47] sm:col-span-2">
                  <span className="font-medium">Stage {activeMarble.step} · {activeMarble.title}</span>
                  <div className="flex items-center gap-1.5">
                    {MARBLE_C2S_STEPS.map((s, i) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => setMarbleStep(i)}
                        aria-label={`Go to stage ${s.step}: ${s.title}`}
                        className={cn(
                          "h-2 cursor-pointer rounded-full transition-all duration-200",
                          i === marbleStep ? "w-7 bg-[#2f1d11]" : i < marbleStep ? "w-2.5 bg-[#9e783c]" : "w-2.5 bg-[#d5cec3]"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hairline-rule my-10 sm:my-12" aria-hidden="true" />

        {/* PART B: TABBED ARCHITECTURAL ENGINEERING EXPLORER */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Inside the specification</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.9vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Doors, timber flooring &amp; facade systems
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Engineering deep-dive categories"
            className="surface-stone inline-flex shrink-0 flex-wrap gap-2 rounded-2xl border border-[#14100c]/10 p-2 lg:flex-nowrap"
          >
            {[
              { id: "doors" as const, label: "Door Engineering", icon: DoorOpen },
              { id: "flooring" as const, label: "Wooden Flooring", icon: Layers },
              { id: "facades" as const, label: "Facade Systems", icon: Building2 },
            ].map((t) => {
              const active = pillarTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  onClick={() => setPillarTab(t.id)}
                  className="wood-tab-3d inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2.5 text-xs font-semibold sm:text-sm"
                >
                  <t.icon size={15} aria-hidden="true" />
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            {pillarTab === "doors" && (
              <motion.div
                key="doors"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-gallery gallery-card-elevated rounded-2xl p-5 sm:rounded-3xl sm:p-8"
              >
                <div className="flex flex-wrap gap-2">
                  {DOOR_SPECS_TABS.map((sub) => {
                    const isSel = sub.id === activeDoor.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        data-active={isSel ? "true" : "false"}
                        onClick={() => setDoorSubTab(sub.id)}
                        className="wood-tab-3d rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-6">
                    <h3 className="font-display text-3xl font-semibold text-[#14100c]">
                      {activeDoor.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4a433c] sm:text-base">
                      {activeDoor.description}
                    </p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {activeDoor.specs.map((sp) => (
                        <div
                          key={sp.name}
                          className="surface-stone rounded-xl border border-[#14100c]/8 p-4"
                        >
                          <p className="text-sm font-semibold text-[#14100c]">{sp.name}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#574f47]">{sp.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                    <TiltWoodCard className="p-2">
                      <img
                        src={asset(activeDoor.image)}
                        alt={`${activeDoor.title} — factory detail`}
                        width={640}
                        height={480}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                    <TiltWoodCard className="p-2">
                      <img
                        src={asset(activeDoor.imageSecondary)}
                        alt={`${activeDoor.title} — cross-section and fabrication`}
                        width={640}
                        height={480}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                    <p className="text-xs text-[#645c53] sm:col-span-2">
                      Authentic fabrication &amp; profile photography from Amuse Group&apos;s modular door millworks.
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {pillarTab === "flooring" && (
              <motion.div
                key="flooring"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-6"
              >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {FLOORING_TYPES.map((fl) => (
                    <TiltWoodCard key={fl.id} className="flex flex-col p-6">
                      <span className="inline-block w-fit rounded-md border border-[#7e5b24]/25 bg-[#f7f2e8] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#7e5b24]">
                        {fl.badge}
                      </span>
                      <h3 className="mt-3.5 font-display text-2xl font-semibold text-[#14100c]">
                        {fl.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#4a433c]">{fl.summary}</p>
                      <ul className="mt-4 space-y-2 border-t border-[#14100c]/10 pt-4">
                        {fl.points.map((pt) => (
                          <li key={pt} className="flex items-start gap-2 text-xs text-[#261f19]">
                            <Check size={13} className="mt-0.5 shrink-0 text-[#7e5b24]" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </TiltWoodCard>
                  ))}
                </div>

                {/* Timber Finish Swatch Bar + Jump to 3D Exploded 3-Ply Plank */}
                <div className="surface-gallery gallery-card-elevated flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:rounded-3xl">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                      Architectural timber tones · <span className="text-[#14100c]">{selectedSwatch}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {FLOOR_SWATCHES.map((sw) => {
                        const isSel = selectedSwatch === sw.name;
                        return (
                          <button
                            key={sw.name}
                            type="button"
                            onClick={() => setSelectedSwatch(sw.name)}
                            className={cn(
                              "inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all",
                              isSel
                                ? "border-[#2f1d11] bg-[#2f1d11] text-[#fbf8f3] shadow-sm"
                                : "border-[#14100c]/14 bg-[#f6f4ef] text-[#261f19] hover:border-[#14100c]/35"
                            )}
                          >
                            <span
                              className="h-4 w-4 rounded-full border border-black/15"
                              style={{ background: `linear-gradient(135deg, ${sw.color}, ${sw.accent})` }}
                            />
                            {sw.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => jumpToTurntable("flooring")}
                    className="wood-btn-primary shrink-0 rounded-xl px-5 py-3 text-sm"
                  >
                    <Rotate3d size={16} aria-hidden="true" />
                    <span>Inspect 3D exploded 3-ply plank</span>
                  </button>
                </div>
              </motion.div>
            )}

            {pillarTab === "facades" && (
              <motion.div
                key="facades"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
                className="surface-gallery gallery-card-elevated rounded-2xl p-5 sm:rounded-3xl sm:p-8"
              >
                <div className="flex flex-wrap gap-2">
                  {FACADE_TABS.map((sub) => {
                    const isSel = sub.id === activeFacade.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        data-active={isSel ? "true" : "false"}
                        onClick={() => setFacadeSubTab(sub.id)}
                        className="wood-tab-3d rounded-xl px-4 py-2 text-xs font-semibold sm:text-sm"
                      >
                        {sub.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-3xl font-semibold text-[#14100c]">
                      {activeFacade.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4a433c] sm:text-base">
                      {activeFacade.description}
                    </p>
                    <ul className="mt-5 space-y-2.5">
                      {activeFacade.specs.map((s) => (
                        <li
                          key={s}
                          className="surface-stone flex items-start gap-3 rounded-xl border border-[#14100c]/8 px-4 py-3 text-xs text-[#261f19] sm:text-sm"
                        >
                          <Check size={15} className="mt-0.5 shrink-0 text-[#7e5b24]" aria-hidden="true" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="lg:col-span-7">
                    <TiltWoodCard className="p-2">
                      <img
                        src={asset(activeFacade.image)}
                        alt={activeFacade.title}
                        width={960}
                        height={720}
                        loading="lazy"
                        className="aspect-[16/10] w-full rounded-xl object-cover"
                      />
                    </TiltWoodCard>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
