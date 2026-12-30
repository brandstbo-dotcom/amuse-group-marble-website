"use client";

import React from "react";
import { Compass, Factory, Gem, ShieldCheck } from "lucide-react";
import { asset } from "@/lib/utils";

const PILLARS = [
  {
    icon: Gem,
    title: "The Foundational Stone",
    body: "Hand-selected Botticino, Calacatta, onyx, and exotic natural marble sourced directly at renowned quarries across Italy, Greece, Spain, Turkey, Oman, Brazil, and India.",
  },
  {
    icon: Factory,
    title: "Owned Processing & Millwork",
    body: "Dedicated stone processing and CNC Cut-to-Size bays in Chittorgarh alongside automated modular wooden door and bespoke cabinetry lines in China — zero middlemen.",
  },
  {
    icon: Compass,
    title: "On-Ground Across 8 Nations",
    body: "Embedded sourcing hubs inspecting every raw block, wooden veneer batch, chandelier, and furniture consignment before crating — ensuring millimeter precision on site.",
  },
  {
    icon: ShieldCheck,
    title: "Built for Global Scale",
    body: "Trusted by global dealers, defining developers, and five-star hospitality brands for rapid turnkey delivery, Cut-to-Size minimal wastage, and enduring architectural craft.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative py-10 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="surface-gallery gallery-card-elevated overflow-hidden rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Story Column */}
            <div className="lg:col-span-7">
              <p className="eyebrow-label">About Amuse Group · Amuse International</p>
              <h2 className="mt-2.5 font-display text-[clamp(2rem,3.9vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
                Where architectural vision meets{" "}
                <span className="italic font-normal">enduring stone &amp; wooden craft</span>
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#3f3933] sm:text-[15.5px]">
                <strong className="font-semibold text-[#14100c]">Amuse Group (Amuse International Pvt. Ltd.)</strong> was founded on a singular principle: iconic spaces deserve materials curated directly at their source, engineered with industrial precision, and delivered ready for landmark execution. What began as our foundational stone legacy in rare imported marble has evolved into an integrated nine-division architectural sourcing house serving premier residences, luxury hotels, global dealers, and skyline developments.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#4a433c] sm:text-[15px]">
                From CNC Cut-to-Size Italian Botticino and exotic backlit onyx processed in Chittorgarh to pre-assembled modular wooden doors, bespoke European kitchens, walk-in wardrobes, 3-ply engineered wooden flooring, strategic sourced products, outdoors &amp; indoor furnitures, and 360° advertisement services, every deliverable travels under one accountable hand — guided by our ethos, <em className="font-display text-base text-[#14100c]">Innovation Today. Legacy Tomorrow.</em>
              </p>

              <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
                {PILLARS.map((item) => (
                  <div
                    key={item.title}
                    className="surface-stone rounded-xl border border-[#14100c]/8 p-4"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#7e5b24]/25 bg-white text-[#7e5b24]">
                        <item.icon size={15} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold leading-tight text-[#14100c]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#574f47] sm:text-[13px]">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Curated Architectural Material Board Column */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#14100c]/10 bg-[#ece8e1]">
                <img
                  src={asset("/images/about-materials.webp")}
                  alt="Curated Amuse Group material board featuring Calacatta Gold marble, Botticino stone, fluted walnut, engineered oak, brushed brass hardware, and architectural moulding"
                  width={1152}
                  height={864}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover lg:aspect-[5/5.2]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14100c]/75 via-transparent to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2 text-[#fbf8f3] sm:inset-x-5 sm:bottom-5">
                  <div>
                    <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#f0cb82]">
                      Strategic Sourcing Atelier
                    </p>
                    <p className="mt-0.5 font-display text-xl font-medium leading-tight sm:text-2xl">
                      Quarry-direct to turnkey site
                    </p>
                  </div>
                  <span className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                    8 Global Hubs
                  </span>
                </div>
              </div>

              <div className="mt-3.5 grid grid-cols-3 divide-x divide-[#14100c]/10 rounded-xl border border-[#14100c]/10 bg-[#faf9f6] text-center">
                {[
                  { v: "2", k: "Dedicated plants" },
                  { v: "9", k: "Core divisions" },
                  { v: "8", k: "Global hubs" },
                ].map((s) => (
                  <div key={s.k} className="px-2 py-3">
                    <p className="font-display text-2xl font-semibold leading-none text-[#14100c]">
                      {s.v}
                    </p>
                    <p className="mt-1 text-[11px] text-[#574f47]">{s.k}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
