"use client";

import React from "react";
import { Globe2, ExternalLink } from "lucide-react";
import { DIVISIONS, SITE_INFO } from "@/lib/data";
import { asset } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="relative border-t border-[#c59638]/26 bg-white/92 pt-12 pb-8 backdrop-blur-md"
      style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <img
              src={asset("/images/amuse-logo.webp")}
              alt="Amuse Group official logo"
              width={116}
              height={80}
              loading="lazy"
              className="h-16 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4a433c]">
              {SITE_INFO.legalEntity} — {SITE_INFO.tagline}. End-to-end strategic sourcing of luxury natural marble, modular wooden doors, bespoke cabinetry, flooring, signage, lighting, and architectural facades.
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#7e5b24]">
              <Globe2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.presenceCountries.join(" · ")}</span>
            </div>
          </div>

          {/* Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7e5b24]">
              Collections
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#3f3933]">
              {DIVISIONS.map((d) => (
                <li key={d.id}>
                  <a
                    href="#collections"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("amuse:select-division", { detail: d.id })
                      )
                    }
                    className="transition-colors hover:text-[#14100c] hover:underline hover:decoration-[#7e5b24]/60 hover:underline-offset-4"
                  >
                    {d.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7e5b24]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#3f3933]">
              <li><a href="#top" className="transition-colors hover:text-[#14100c]">Brand film</a></li>
              <li><a href="#about" className="transition-colors hover:text-[#14100c]">About Amuse</a></li>
              <li><a href="#clients" className="transition-colors hover:text-[#14100c]">Esteemed clients</a></li>
              <li><a href="#collections" className="transition-colors hover:text-[#14100c]">3D material atelier</a></li>
              <li><a href="#engineering" className="transition-colors hover:text-[#14100c]">Marble C2S process</a></li>
              <li><a href="#gallery" className="transition-colors hover:text-[#14100c]">Lookbook gallery</a></li>
              <li><a href="#factories" className="transition-colors hover:text-[#14100c]">Factories &amp; machinery</a></li>
              <li><a href="#global-network" className="transition-colors hover:text-[#14100c]">Global partners</a></li>
            </ul>
          </div>

          {/* India Offices */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7e5b24]">
              India Offices
            </h3>
            <div className="mt-3.5 space-y-3.5 text-xs leading-relaxed text-[#4a433c]">
              {SITE_INFO.offices.map((off) => (
                <div key={off.id}>
                  <p className="font-semibold text-[#14100c]">{off.label}</p>
                  <p className="mt-0.5">{off.address}</p>
                </div>
              ))}
              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="https://www.woodmarksurfaces.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#7e5b24] hover:underline hover:underline-offset-4"
                >
                  www.woodmarksurfaces.in <ExternalLink size={11} aria-hidden="true" />
                </a>
                <a
                  href="https://www.kiwaad.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#7e5b24] hover:underline hover:underline-offset-4"
                >
                  www.kiwaad.com <ExternalLink size={11} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hairline-rule mt-10 mb-5" aria-hidden="true" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[#645c53] sm:flex-row sm:items-center">
          <p>© {year} {SITE_INFO.brand} ({SITE_INFO.legalEntity}). All rights reserved.</p>
          <p>Innovation Today. Legacy Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
}
