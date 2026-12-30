"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Rotate3d,
  Scan,
  Wind,
  Scissors,
  Flame,
  Sparkles,
  Box,
  DoorOpen,
  Layers,
  Building2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  MARBLE_C2S_STEPS,
  DOOR_SPECS_TABS,
  FACADE_TABS,
  FLOORING_TYPES,
  type DivisionId,
} from "@/lib/data";
import { TiltWoodCard } from "@/components/ui/TiltWoodCard";
import { asset, cn } from "@/lib/utils";

const STEP_ICONS = [Scan, Wind, Scissors, Flame, Sparkles, Box];

const FLOOR_SWATCHES = [
  { name: "White Oak", color: "#d5bc96", accent: "#a8895e" },
  { name: "Natural Oak", color: "#c29965", accent: "#8c6536" },
  { name: "Rustic Brown", color: "#704a2b", accent: "#422713" },
  { name: "Grey Oak", color: "#9b9287", accent: "#6d665e" },
  { name: "Smoked Walnut", color: "#3d2618", accent: "#1e110a" },
];

export function CraftEngineeringSection() {
  const [marbleStep, setMarbleStep] = useState(0);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [pillarTab, setPillarTab] = useState<"doors" | "flooring" | "facades">("doors");
  const [doorSubTab, setDoorSubTab] = useState(DOOR_SPECS_TABS[0].id);
  const [facadeSubTab, setFacadeSubTab] = useState(FACADE_TABS[0].id);
  const [selectedSwatch, setSelectedSwatch] = useState(FLOOR_SWATCHES[0].name);

  const touchStartX = useRef<number | null>(null);

  const activeMarble = MARBLE_C2S_STEPS[marbleStep];
  const stagePhotos = activeMarble.gallery;
  const activePhoto = stagePhotos[photoIdx] ?? stagePhotos[0];

  const activeDoor = DOOR_SPECS_TABS.find((t) => t.id === doorSubTab) ?? DOOR_SPECS_TABS[0];
  const activeFacade = FACADE_TABS.find((t) => t.id === facadeSubTab) ?? FACADE_TABS[0];

  const selectStage = (idx: number) => {
    setMarbleStep(idx);
    setPhotoIdx(0);
  };

  const prevPhoto = () => {
    setPhotoIdx((i) => (i - 1 + stagePhotos.length) % stagePhotos.length);
  };

  const nextPhoto = () => {
    setPhotoIdx((i) => (i + 1) % stagePhotos.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 40) {
      if (delta < 0) nextPhoto();
      else prevPhoto();
    }
  };

  const jumpToTurntable = (division: DivisionId) => {
    window.dispatchEvent(new CustomEvent("amuse:select-division", { detail: division }));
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

        {/* 6 Interactive Marble & Gold Step Tabs */}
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
                  onClick={() => selectStage(idx)}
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
                        active ? "font-medium text-[#38240a]" : "text-[#5d4b31]"
                      )}
                    >
                      {st.metric}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Stage Detail Panel + Interactive Swipeable 4-Photo Collage */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeMarble.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
              className="surface-gallery gallery-card-elevated mt-6 grid gap-7 rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
            >
              <div className="lg:col-span-6">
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

                {/* Stage progress switcher */}
                <div className="surface-stone mt-5 flex items-center justify-between rounded-xl border border-[#14100c]/8 px-4 py-2.5 text-xs text-[#574f47]">
                  <span className="font-medium">
                    Stage {activeMarble.step} · {activeMarble.title}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {MARBLE_C2S_STEPS.map((s, i) => (
                      <button
                        key={s.step}
                        type="button"
                        onClick={() => selectStage(i)}
                        aria-label={`Go to stage ${s.step}: ${s.title}`}
                        className={cn(
                          "h-2 cursor-pointer rounded-full transition-all duration-200",
                          i === marbleStep
                            ? "w-7 bg-[#9e6e1a]"
                            : i < marbleStep
                              ? "w-2.5 bg-[#d4a644]"
                              : "w-2.5 bg-[#dcd3c4]"
                        )}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Swipeable 4-Photo Collage Gallery */}
              <div className="lg:col-span-6">
                <div
                  className="relative overflow-hidden rounded-2xl border border-[#c59638]/28 bg-[#f5f0e4]"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ece6da]">
                    <img
                      src={asset(activePhoto.src)}
                      alt={activePhoto.caption}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="h-full w-full object-cover transition-all duration-300"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#14100c]/75 to-transparent"
                    />
                    {/* Swipe indicator badge */}
                    <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-[#14100c]/70 px-3 py-1 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
                      Photo {photoIdx + 1} / {stagePhotos.length} · Swipe or tap
                    </span>

                    {/* Left / Right swipe controls */}
                    <div className="absolute left-2.5 top-1/2 -translate-y-1/2">
                      <button
                        type="button"
                        onClick={prevPhoto}
                        className="wood-btn-primary h-9 w-9 min-h-0 rounded-full p-0"
                        aria-label={`Previous ${activeMarble.title} photo`}
                      >
                        <ChevronLeft size={16} />
                      </button>
                    </div>
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2">
                      <button
                        type="button"
                        onClick={nextPhoto}
                        className="wood-btn-primary h-9 w-9 min-h-0 rounded-full p-0"
                        aria-label={`Next ${activeMarble.title} photo`}
                      >
                        <ChevronRight size={16} />
                      </button>
                    </div>

                    <p className="absolute inset-x-3 bottom-2.5 text-xs font-medium text-[#fbf8f3] drop-shadow">
                      {activePhoto.caption}
                    </p>
                  </div>
                </div>

                {/* 4-Photo Clickable Collage Strip */}
                <div className="mt-3 grid grid-cols-4 gap-2.5">
                  {stagePhotos.map((ph, idx) => {
                    const isSel = idx === photoIdx;
                    return (
                      <button
                        key={ph.src}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        aria-label={`View photo ${idx + 1}: ${ph.caption}`}
                        className={cn(
                          "group relative overflow-hidden rounded-xl border bg-[#f5f0e4] p-0.5 transition-all",
                          isSel
                            ? "border-[#c7912c] ring-2 ring-[#deb253]/55"
                            : "border-[#14100c]/12 opacity-78 hover:opacity-100"
                        )}
                      >
                        <img
                          src={asset(ph.src)}
                          alt={ph.caption}
                          width={240}
                          height={180}
                          loading="lazy"
                          className="aspect-[4/3] w-full rounded-[9px] object-cover"
                        />
                      </button>
                    );
                  })}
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
              Doors, wooden flooring &amp; facade systems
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
                      Authentic fabrication &amp; profile photography from Amuse Group&apos;s modular door millwork plant.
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

                {/* Wooden Finish Swatch Bar + Jump to 3D Exploded 3-Ply Plank */}
                <div className="surface-gallery gallery-card-elevated flex flex-col items-start justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:rounded-3xl">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                      Architectural wooden tones · <span className="text-[#14100c]">{selectedSwatch}</span>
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
                                ? "border-[#b88424] bg-[#f4d786] text-[#181004] shadow-sm"
                                : "border-[#14100c]/14 bg-[#f6f4ef] text-[#261f19] hover:border-[#b88424]/60"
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
