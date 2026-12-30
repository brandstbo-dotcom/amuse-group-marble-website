"use client";

import React, { useEffect, useState } from "react";
import { Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import { asset, cn } from "@/lib/utils";

const GALLERY_ITEMS = [
  {
    src: "/images/hero-poster.webp",
    title: "Grand Hospitality Lobby",
    category: "Integrated Interiors",
    span: "sm:col-span-2 lg:col-span-7 lg:row-span-2",
  },
  {
    src: "/images/cat-doors.webp",
    title: "Fluted Walnut Pivot Doors",
    category: "Modular Door Systems",
    span: "lg:col-span-5",
  },
  {
    src: "/images/cat-hardware.webp",
    title: "Brushed Brass & Smart Hardware",
    category: "Architectural Details",
    span: "lg:col-span-5",
  },
  {
    src: "/images/cat-kitchens.webp",
    title: "European Bespoke Kitchens",
    category: "Modular Cabinetry",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-wardrobes.webp",
    title: "Walk-In Luxury Wardrobes",
    category: "Tailored Millwork",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-flooring.webp",
    title: "Wide-Plank Engineered Oak",
    category: "Wooden Flooring",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-lighting.webp",
    title: "Sculptural Atrium Chandeliers",
    category: "Custom Lighting",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-signage.webp",
    title: "Illuminated Wayfinding Totems",
    category: "Architectural Signage",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-outdoor.webp",
    title: "Modern Poolside Collections",
    category: "Lifestyle Outdoors",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-furniture-living.webp",
    title: "Bespoke Indoor & Resort Living",
    category: "Outdoors & Indoor Furnitures",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-advertisement.webp",
    title: "Architectural DOOH & Brand Media",
    category: "Advertisement Services",
    span: "lg:col-span-4",
  },
  {
    src: "/images/cat-marble.webp",
    title: "Imported Exotic Marble Slabs",
    category: "Natural Stone",
    span: "lg:col-span-4",
  },
];

export function SignatureGallerySection() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? 0 : (i + 1) % GALLERY_ITEMS.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx]);

  const current = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section id="gallery" className="relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Strategic Sourcing Lookbook</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.1rem,4vw,3.45rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14100c]">
              Every surface, every room, one cohesive hand
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#574f47]">
            Select any frame to inspect architectural finishes full-screen.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => (
            <div
              key={item.title}
              className={cn(
                "gallery-card group overflow-hidden rounded-2xl bg-white p-1.5 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(20,15,10,0.28)]",
                item.span
              )}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative block h-full min-h-[240px] w-full cursor-pointer overflow-hidden rounded-xl bg-[#ece8e1] text-left focus-visible:outline-none sm:min-h-[260px]"
                aria-label={`Inspect ${item.title} — ${item.category}`}
              >
                <img
                  src={asset(item.src)}
                  alt={`${item.title} — ${item.category} by Amuse Group`}
                  width={960}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120e0b]/82 via-[#120e0b]/12 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-5 sm:bottom-5">
                  <div>
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#f0cb82]">
                      {item.category}
                    </span>
                    <span className="mt-0.5 block font-display text-xl font-medium leading-tight text-[#fbf8f3] sm:text-2xl">
                      {item.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110 group-hover:bg-white group-hover:text-[#14100c]"
                  >
                    <Expand size={14} strokeWidth={1.9} />
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {current && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0f0c09]/90 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/12 bg-[#16120e] p-3 shadow-2xl sm:rounded-3xl sm:p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-1">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#f0cb82]">
                  {current.category} · {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                </p>
                <p className="font-display text-2xl font-medium text-[#fbf8f3]">{current.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                className="wood-btn-secondary h-11 w-11 shrink-0 rounded-xl p-0"
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative overflow-hidden rounded-xl bg-black sm:rounded-2xl">
              <img
                src={asset(current.src)}
                alt={current.title}
                className="max-h-[72svh] w-full object-contain"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  className="wood-btn-primary h-11 w-11 rounded-full p-0"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={20} />
                </button>
              </div>
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_ITEMS.length)}
                  className="wood-btn-primary h-11 w-11 rounded-full p-0"
                  aria-label="Next image"
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
