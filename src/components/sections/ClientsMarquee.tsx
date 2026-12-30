"use client";

import React from "react";
import { asset } from "@/lib/utils";

interface ClientLogo {
  name: string;
  src: string;
  maxH?: string;
}

const CLIENT_LOGOS: ClientLogo[] = [
  { name: "DLF — Building India", src: "/images/clients/dlf.webp", maxH: "max-h-9 sm:max-h-10" },
  { name: "Emaar India", src: "/images/clients/emaar.webp", maxH: "max-h-9 sm:max-h-11" },
  { name: "The Oberoi Group", src: "/images/clients/oberoi.webp", maxH: "max-h-11 sm:max-h-13" },
  { name: "The Leela Palaces, Hotels & Resorts", src: "/images/clients/the-leela.webp", maxH: "max-h-13 sm:max-h-14" },
  { name: "Godrej Properties", src: "/images/clients/godrej.webp", maxH: "max-h-14 sm:max-h-16" },
  { name: "Signature Global", src: "/images/clients/signature-global.svg", maxH: "max-h-9 sm:max-h-10" },
  { name: "GMR Group", src: "/images/clients/gmr-group.svg", maxH: "max-h-8 sm:max-h-9" },
  { name: "Brookfield India Real Estate Trust", src: "/images/clients/brookfield.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Hines", src: "/images/clients/hines.webp", maxH: "max-h-7 sm:max-h-8" },
  { name: "Elan Group — Building the Future", src: "/images/clients/elan.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Whiteland Corporation", src: "/images/clients/whiteland.webp", maxH: "max-h-8 sm:max-h-9" },
  { name: "Krisumi Corporation", src: "/images/clients/krisumi.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "M3M India", src: "/images/clients/m3m.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Kalpataru", src: "/images/clients/kalpataru.webp", maxH: "max-h-8 sm:max-h-9" },
  { name: "Hero Homes", src: "/images/clients/hero-homes.webp", maxH: "max-h-11 sm:max-h-13" },
  { name: "IREO — The Big Multiplier", src: "/images/clients/ireo.webp", maxH: "max-h-9 sm:max-h-10" },
  { name: "Amrita Hospital Faridabad", src: "/images/clients/amrita.webp", maxH: "max-h-10 sm:max-h-11" },
  { name: "Blackstone", src: "/images/clients/blackstone.webp", maxH: "max-h-9 sm:max-h-10" },
];

export function ClientsMarquee() {
  return (
    <section
      id="clients"
      aria-label="Esteemed clients"
      className="surface-band relative py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow-label">Esteemed partners &amp; developments</p>
            <h2 className="mt-2.5 font-display text-[clamp(1.95rem,3.6vw,3rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Trusted by global dealers, developers &amp; hospitality leaders
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#574f47]">
            Hover over any partner emblem to reveal its full colour mark across our portfolio of global dealers, landmark developers, and five-star hospitality groups.
          </p>
        </div>

        {/* Crisp 6x3 desktop / 3x6 tablet / 2x9 mobile hairline logo matrix — B&W at rest, vivid color on hover */}
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#14100c]/10 bg-[#14100c]/10 shadow-[0_18px_40px_-30px_rgba(20,15,10,0.18)] sm:grid-cols-3 lg:grid-cols-6">
          {CLIENT_LOGOS.map((client) => (
            <div
              key={client.name}
              tabIndex={0}
              className="group flex h-24 items-center justify-center bg-white/95 px-5 py-4 outline-none transition-colors duration-300 hover:bg-white focus-visible:bg-white sm:h-28 sm:px-6"
            >
              <img
                src={asset(client.src)}
                alt={client.name}
                title={client.name}
                loading="eager"
                decoding="async"
                className={`${client.maxH ?? "max-h-10"} w-auto max-w-[84%] object-contain opacity-75 grayscale contrast-[1.12] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.07] group-hover:opacity-100 group-hover:grayscale-0 group-hover:contrast-100 group-focus-visible:scale-[1.07] group-focus-visible:opacity-100 group-focus-visible:grayscale-0 group-focus-visible:contrast-100 group-active:opacity-100 group-active:grayscale-0`}
              />
            </div>
          ))}
        </div>

        <p className="mt-4 text-center text-xs tracking-[0.01em] text-[#645c53] sm:text-left">
          Trusted across premier residential developments, global dealer networks, and five-star hospitality destinations.
        </p>
      </div>
    </section>
  );
}
