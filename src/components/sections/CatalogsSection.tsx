"use client";

import React, { useEffect, useState } from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { CATALOGS, DIVISIONS, type CatalogItem, type DivisionId } from "@/lib/data";
import { asset, cn } from "@/lib/utils";

const CATEGORIES = [
  "All Catalogs",
  "Marble & Corporate Overview",
  "Modular Door Systems",
  "Wooden Flooring & Surfaces",
  "Strategic Sourced Products",
  "Outdoors & Indoor Furnitures",
  "Architectural Signage & Media",
  "Advertisement Services",
];

export function CatalogsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All Catalogs");
  const [modalCatalogs, setModalCatalogs] = useState<CatalogItem[] | null>(null);
  const [activeCatalogIdx, setActiveCatalogIdx] = useState(0);
  const [activeSpreadIdx, setActiveSpreadIdx] = useState(0);
  const [modalTitle, setModalTitle] = useState<string>("Product Catalog");

  const filtered =
    selectedCategory === "All Catalogs"
      ? CATALOGS
      : CATALOGS.filter((c) => c.category === selectedCategory);

  const openCatalog = (cat: CatalogItem) => {
    setModalTitle(cat.title);
    setModalCatalogs([cat]);
    setActiveCatalogIdx(0);
    setActiveSpreadIdx(0);
  };

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<{ divisionId?: DivisionId; slug?: string }>).detail;
      if (!detail) return;
      if (detail.slug) {
        const found = CATALOGS.find((c) => c.slug === detail.slug);
        if (found) {
          setModalTitle(found.title);
          setModalCatalogs([found]);
          setActiveCatalogIdx(0);
          setActiveSpreadIdx(0);
        }
        return;
      }
      if (detail.divisionId) {
        const div = DIVISIONS.find((d) => d.id === detail.divisionId);
        const matched = CATALOGS.filter((c) => c.divisions.includes(detail.divisionId!));
        const list = matched.length > 0 ? matched : [CATALOGS[0]];
        setModalTitle(div ? `${div.shortTitle} — Catalog` : "Product Catalog");
        setModalCatalogs(list);
        setActiveCatalogIdx(0);
        setActiveSpreadIdx(0);
      }
    };
    window.addEventListener("amuse:open-catalog", handler);
    return () => window.removeEventListener("amuse:open-catalog", handler);
  }, []);

  useEffect(() => {
    if (!modalCatalogs) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalCatalogs(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalCatalogs]);

  const activeModalCat = modalCatalogs ? modalCatalogs[activeCatalogIdx] ?? modalCatalogs[0] : null;
  const spreads = activeModalCat?.previews ?? [];

  return (
    <section id="catalogs" className="surface-band relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Digital catalog library</p>
            <h2 className="mt-2.5 font-display text-[clamp(2.05rem,4vw,3.4rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#14100c]">
              Browse &amp; download product catalogs
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
            Preview compressed visual spreads right on screen or download lightweight, specification-ready PDF catalogs across every Amuse Group division.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter catalogs by division"
          className="mt-7 flex flex-wrap gap-2"
        >
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                data-active={active ? "true" : "false"}
                onClick={() => setSelectedCategory(cat)}
                className="wood-tab-3d rounded-xl px-3.5 py-2 text-xs font-semibold sm:text-[13px]"
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Responsive Catalog Cards Grid */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((item) => (
            <article
              key={item.slug}
              className="surface-gallery gallery-card group flex flex-col overflow-hidden rounded-2xl transition-shadow duration-300"
            >
              <button
                type="button"
                onClick={() => openCatalog(item)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden border-b border-[#c59638]/20 bg-[#f6f1e6] text-left focus-visible:outline-none"
                aria-label={`Preview ${item.title} PDF spreads`}
              >
                <img
                  src={asset(item.cover)}
                  alt={`${item.title} catalog cover`}
                  width={780}
                  height={585}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100c]/65 via-transparent to-transparent"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[#d4a644]/40 bg-white/94 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#7a5310] shadow-sm">
                  <FileText size={11} aria-hidden="true" />
                  {item.pages} Pages · {item.sizeMB}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-[#14100c]/75 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors group-hover:bg-[#deb253] group-hover:text-[#171004]">
                  <Eye size={12} aria-hidden="true" />
                  <span>Preview</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
                  {item.category}
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-[#14100c]">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4a433c]">
                  {item.description}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-[#c59638]/18 pt-4">
                  <button
                    type="button"
                    onClick={() => openCatalog(item)}
                    className="wood-btn-secondary flex-1 rounded-xl px-3 py-2 text-xs"
                  >
                    <BookOpen size={13} aria-hidden="true" />
                    <span>View</span>
                  </button>
                  <a
                    href={asset(item.pdf)}
                    download={`${item.slug}.pdf`}
                    className="wood-btn-primary flex-1 rounded-xl px-3 py-2 text-xs"
                  >
                    <Download size={13} aria-hidden="true" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Catalog Spread Preview & PDF Download Modal */}
      {modalCatalogs && activeModalCat && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#120e0a]/72 p-3 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={modalTitle}
          onClick={() => setModalCatalogs(null)}
        >
          <div
            className="my-auto flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#c89a3c]/35 bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#c59638]/20 bg-[#fdfbf7] px-5 py-4 sm:px-7 sm:py-5">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#946819]">
                  {modalTitle} · Compressed Web PDF ({activeModalCat.pages} pages · {activeModalCat.sizeMB})
                </p>
                <h3 className="mt-0.5 truncate font-display text-2xl font-semibold text-[#14100c] sm:text-3xl">
                  {activeModalCat.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalCatalogs(null)}
                className="wood-btn-secondary h-11 w-11 shrink-0 rounded-xl p-0"
                aria-label="Close catalog viewer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Multiple Catalogs Switcher when Division has > 1 Catalog */}
            {modalCatalogs.length > 1 && (
              <div className="flex flex-wrap gap-2 border-b border-[#c59638]/18 bg-[#faf6ed] px-5 py-3 sm:px-7">
                {modalCatalogs.map((cat, idx) => (
                  <button
                    key={cat.slug}
                    type="button"
                    data-active={idx === activeCatalogIdx ? "true" : "false"}
                    onClick={() => {
                      setActiveCatalogIdx(idx);
                      setActiveSpreadIdx(0);
                    }}
                    className="wood-tab-3d rounded-xl px-3.5 py-2 text-xs font-semibold"
                  >
                    {cat.title} ({cat.sizeMB})
                  </button>
                ))}
              </div>
            )}

            {/* Spread Preview Viewer */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7">
              <p className="text-sm leading-relaxed text-[#4a433c]">
                {activeModalCat.description}
              </p>

              {/* Main Preview Frame */}
              <div className="relative mt-4 overflow-hidden rounded-2xl border border-[#c59638]/25 bg-[#f7f2e8]">
                <img
                  src={asset(spreads[activeSpreadIdx] ?? activeModalCat.cover)}
                  alt={`${activeModalCat.title} — preview page ${activeSpreadIdx + 1}`}
                  className="max-h-[48svh] w-full object-contain"
                />
                {spreads.length > 1 && (
                  <>
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSpreadIdx((i) => (i - 1 + spreads.length) % spreads.length)
                        }
                        className="wood-btn-primary h-10 w-10 min-h-0 rounded-full p-0"
                        aria-label="Previous preview page"
                      >
                        <ChevronLeft size={18} />
                      </button>
                    </div>
                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                      <button
                        type="button"
                        onClick={() => setActiveSpreadIdx((i) => (i + 1) % spreads.length)}
                        className="wood-btn-primary h-10 w-10 min-h-0 rounded-full p-0"
                        aria-label="Next preview page"
                      >
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </>
                )}
              </div>

              {/* Clickable Preview Page Strip */}
              <div className="mt-3.5 grid grid-cols-4 gap-2.5">
                {spreads.map((sp, i) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => setActiveSpreadIdx(i)}
                    className={cn(
                      "overflow-hidden rounded-xl border bg-[#f7f2e8] p-1 transition-all",
                      i === activeSpreadIdx
                        ? "border-[#c7912c] ring-2 ring-[#deb253]/50"
                        : "border-[#14100c]/12 opacity-75 hover:opacity-100"
                    )}
                    aria-label={`View preview spread ${i + 1}`}
                  >
                    <img
                      src={asset(sp)}
                      alt={`${activeModalCat.title} thumbnail ${i + 1}`}
                      className="aspect-[4/3] w-full rounded-lg object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Footer Download & Full PDF CTA */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#c59638]/22 bg-[#fdfbf7] px-5 py-4 sm:px-7">
              <a
                href="#inquiry-form"
                onClick={() => setModalCatalogs(null)}
                className="text-xs font-semibold text-[#8c6115] underline decoration-[#c7912c]/60 underline-offset-4 hover:text-[#14100c]"
              >
                Need custom project pricing or samples? Go to Inquiry Desk →
              </a>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={asset(activeModalCat.pdf)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wood-btn-secondary rounded-xl px-4 py-2.5 text-xs sm:text-sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>Open Full PDF</span>
                </a>
                <a
                  href={asset(activeModalCat.pdf)}
                  download={`${activeModalCat.slug}.pdf`}
                  className="wood-btn-primary rounded-xl px-5 py-2.5 text-xs sm:text-sm"
                >
                  <Download size={14} aria-hidden="true" />
                  <span>Download Catalog ({activeModalCat.sizeMB})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
