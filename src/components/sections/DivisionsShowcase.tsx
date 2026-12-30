"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  X,
  Gem,
  DoorOpen,
  UtensilsCrossed,
  Shirt,
  Layers,
  Signpost,
  Sparkles,
  Sofa,
  Megaphone,
} from "lucide-react";
import { DIVISIONS, type Division, type DivisionId } from "@/lib/data";
import { asset, cn } from "@/lib/utils";

const MaterialTurntable3D = dynamic(
  () =>
    import("@/components/three/MaterialTurntable3D").then(
      (m) => m.MaterialTurntable3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="gallery-card-elevated flex h-[440px] w-full flex-col items-center justify-center rounded-2xl bg-[#f7f2e8] p-8 text-center sm:h-[520px] sm:rounded-3xl lg:h-[620px]">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#14100c]/15 border-t-[#b88424]" />
        <p className="mt-4 font-display text-xl text-[#14100c]">Preparing 3D Material Studio</p>
        <p className="mt-1 text-xs text-[#645c53]">Loading calibrated surfaces and golden lighting…</p>
      </div>
    ),
  }
);

const DIVISION_ICONS: Record<DivisionId, React.ElementType> = {
  marble: Gem,
  doors: DoorOpen,
  kitchens: UtensilsCrossed,
  wardrobes: Shirt,
  flooring: Layers,
  signage: Signpost,
  "strategic-sourced": Sparkles,
  furniture: Sofa,
  advertisement: Megaphone,
};

export function DivisionsShowcase() {
  const [activeId, setActiveId] = useState<DivisionId>("marble");
  const [detailDivision, setDetailDivision] = useState<Division | null>(null);

  const active = DIVISIONS.find((d) => d.id === activeId) ?? DIVISIONS[0];

  useEffect(() => {
    const handler = (e: Event) => {
      const id = (e as CustomEvent<DivisionId>).detail;
      if (id && DIVISIONS.some((d) => d.id === id)) {
        setActiveId(id);
      }
    };
    window.addEventListener("amuse:select-division", handler);
    return () => window.removeEventListener("amuse:select-division", handler);
  }, []);

  useEffect(() => {
    if (!detailDivision) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailDivision(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [detailDivision]);

  const openDivisionCatalog = (divisionId: DivisionId) => {
    window.dispatchEvent(new CustomEvent("amuse:open-catalog", { detail: { divisionId } }));
  };

  const goToInquiry = (shortTitle: string) => {
    setDetailDivision(null);
    window.dispatchEvent(new CustomEvent("amuse:prefill-inquiry", { detail: shortTitle }));
    document.getElementById("inquiry-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="collections" className="relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Nine integrated architectural divisions</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.1rem,4.1vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#14100c]">
              Interiors &amp; surfaces crafted with precision
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
            Click any division to inspect, rotate, and zoom its detailed 3D architectural model or preview and download its official PDF catalog.
          </p>
        </div>

        {/* Main Split Grid: Sticky 3D Turntable + Click-Only 9 Division Selector Tabs */}
        <div className="mt-8 grid min-w-0 grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-9">
          {/* 3D Turntable Stage (right on desktop, top on mobile) */}
          <div className="min-w-0 lg:sticky lg:top-24 lg:order-2 lg:col-span-6">
            <MaterialTurntable3D
              activeId={active.id}
              activeIndex={active.index}
              caption={active.turntableCaption}
              detail={active.turntableDetail}
            />
          </div>

          {/* Interactive Click-Only Marble & Gold Tabs + Active Spec Card */}
          <div className="min-w-0 lg:order-1 lg:col-span-6">
            <div
              role="tablist"
              aria-label="Amuse Group architectural divisions"
              className="grid grid-cols-1 gap-2.5 sm:grid-cols-2"
            >
              {DIVISIONS.map((div, idx) => {
                const isSelected = div.id === active.id;
                const Icon = DIVISION_ICONS[div.id];
                const spanFullOnLastOdd = idx === DIVISIONS.length - 1 && DIVISIONS.length % 2 === 1;
                return (
                  <button
                    key={div.id}
                    type="button"
                    role="tab"
                    id={`tab-${div.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${div.id}`}
                    data-active={isSelected ? "true" : "false"}
                    onClick={() => setActiveId(div.id)}
                    className={cn(
                      "wood-tab-3d flex items-center gap-3 rounded-xl px-3.5 py-3 text-left",
                      spanFullOnLastOdd && "sm:col-span-2"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors",
                        isSelected
                          ? "border-[#7a5310]/32 bg-white/48 text-[#1a1104]"
                          : "border-[#b8892c]/32 bg-white/80 text-[#7d5614]"
                      )}
                    >
                      <Icon size={15} strokeWidth={1.75} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-[10.5px] font-bold tracking-[0.12em] tabular-nums",
                          isSelected ? "text-[#382307]" : "text-[#8e6318]"
                        )}
                      >
                        {div.index}
                      </span>
                      <span className="block truncate text-[13.5px] font-semibold leading-tight">
                        {div.shortTitle}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Clean White Architectural Division Panel */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={active.id}
                role="tabpanel"
                id={`panel-${active.id}`}
                aria-labelledby={`tab-${active.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                className="surface-gallery gallery-card-elevated mt-6 min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#14100c]/10 bg-[#ece8e1]">
                  <img
                    src={asset(active.image)}
                    alt={active.imageAlt}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120e0b]/68 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap gap-1.5">
                    {active.originsOrTypes.slice(0, 5).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/25 bg-white/92 px-2.5 py-1 text-[11px] font-medium text-[#14100c] shadow-sm backdrop-blur-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7e5b24]">
                    {active.index} · {active.subtitle}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold leading-tight text-[#14100c] sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
                    {active.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {active.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#2c251f] sm:text-sm">
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/35 bg-[#f7f2e8] text-[#7e5b24]">
                          <Check size={10} strokeWidth={2.75} aria-hidden="true" />
                        </span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#14100c]/10 pt-5">
                    <button
                      type="button"
                      onClick={() => setDetailDivision(active)}
                      className="wood-btn-primary rounded-xl px-5 py-2.5 text-sm"
                    >
                      <span>View project references</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openDivisionCatalog(active.id)}
                      className="wood-btn-secondary rounded-xl px-5 py-2.5 text-sm"
                    >
                      <BookOpen size={15} aria-hidden="true" />
                      <span>Catalog</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Division Detail Light Gallery Modal */}
      {detailDivision && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#14100c]/65 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={detailDivision.title}
          onClick={() => setDetailDivision(null)}
        >
          <div
            className="my-auto max-h-[86svh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#14100c]/12 bg-white p-5 shadow-2xl sm:rounded-3xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7e5b24]">
                  Division {detailDivision.index} · {detailDivision.subtitle}
                </p>
                <h3 className="mt-1 font-display text-3xl font-semibold text-[#14100c]">
                  {detailDivision.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDetailDivision(null)}
                className="wood-btn-secondary h-11 w-11 shrink-0 rounded-xl p-0"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#14100c]/10 bg-[#f0ece5]">
              <img
                src={asset(detailDivision.image)}
                alt={detailDivision.imageAlt}
                width={960}
                height={720}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
              {detailDivision.description}
            </p>

            <div className="surface-stone mt-5 rounded-xl border border-[#14100c]/8 p-4 sm:p-5">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                Range &amp; sourcing origins
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {detailDivision.originsOrTypes.map((o) => (
                  <span
                    key={o}
                    className="rounded-md border border-[#14100c]/10 bg-white px-3 py-1 text-xs font-medium text-[#14100c]"
                  >
                    {o}
                  </span>
                ))}
              </div>
            </div>

            <div className="surface-stone mt-3.5 rounded-xl border border-[#14100c]/8 p-4 sm:p-5">
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                Signature applications
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {detailDivision.notableClients.map((c) => (
                  <span
                    key={c}
                    className="rounded-md border border-[#14100c]/10 bg-white px-3 py-1 text-xs text-[#3f3933]"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = detailDivision.id;
                  setDetailDivision(null);
                  openDivisionCatalog(id);
                }}
                className="wood-btn-secondary rounded-xl px-4.5 py-2.5 text-sm"
              >
                <BookOpen size={15} aria-hidden="true" />
                <span>Catalog</span>
              </button>
              <button
                type="button"
                onClick={() => goToInquiry(detailDivision.shortTitle)}
                className="wood-btn-primary rounded-xl px-5 py-2.5 text-sm"
              >
                Request sampling &amp; pricing
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
