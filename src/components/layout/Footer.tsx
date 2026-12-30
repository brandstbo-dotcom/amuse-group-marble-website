"use client";

import React from "react";
import Link from "next/link";
import { Globe2, ExternalLink, Phone, Mail } from "lucide-react";
import { DIVISIONS, SITE_INFO } from "@/lib/data";
import { asset } from "@/lib/utils";

export function Footer() {
  const year = new Date().getFullYear();
  const hq = SITE_INFO.offices[0];

  return (
    <footer
      className="relative border-t border-[#c59638]/26 bg-white/94 pt-12 pb-8 backdrop-blur-md"
      style={{ paddingBottom: "max(2rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href="#top"
              aria-label="Amuse Group — Return to top"
              className="inline-block rounded-lg"
            >
              <img
                src={asset("/images/amuse-logo.webp")}
                alt="Amuse Group official logo"
                width={116}
                height={80}
                loading="lazy"
                className="h-16 w-auto object-contain"
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#4a433c]">
              {SITE_INFO.legalEntity} — {SITE_INFO.tagline}. End-to-end strategic sourcing of luxury natural marble, modular wooden doors, bespoke cabinetry, wooden flooring, architectural signage, strategic sourced products, furnitures, and 360° advertisement services.
            </p>
            <div className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#946819]">
              <Globe2 size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.presenceCountries.join(" · ")}</span>
            </div>
          </div>

          {/* All 9 Collections */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946819]">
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
                    className="transition-colors hover:text-[#14100c] hover:underline hover:decoration-[#b88424]/60 hover:underline-offset-4"
                  >
                    {d.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946819]">
              Explore
            </h3>
            <ul className="mt-3.5 space-y-2 text-sm text-[#3f3933]">
              <li><a href="#top" className="transition-colors hover:text-[#14100c]">Brand film</a></li>
              <li><a href="#about" className="transition-colors hover:text-[#14100c]">About Amuse</a></li>
              <li><a href="#clients" className="transition-colors hover:text-[#14100c]">Global partners</a></li>
              <li><a href="#collections" className="transition-colors hover:text-[#14100c]">3D material atelier</a></li>
              <li><a href="#catalogs" className="transition-colors hover:text-[#14100c]">Product catalogs</a></li>
              <li><a href="#engineering" className="transition-colors hover:text-[#14100c]">Marble C2S process</a></li>
              <li><a href="#gallery" className="transition-colors hover:text-[#14100c]">Lookbook gallery</a></li>
              <li><a href="#factories" className="transition-colors hover:text-[#14100c]">Factories</a></li>
              <li><a href="#inquiry-form" className="transition-colors hover:text-[#14100c]">Request sampling</a></li>
            </ul>
          </div>

          {/* Head Office, Clickable Contacts & All 3 Group Websites */}
          <div className="sm:col-span-2 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#946819]">
              Head Office &amp; Links
            </h3>
            <div className="mt-3.5 space-y-3.5 text-xs leading-relaxed text-[#4a433c]">
              <div>
                <p className="font-semibold text-[#14100c]">{hq.label}</p>
                <p className="mt-0.5">{hq.address}</p>
              </div>

              <div className="space-y-1.5 pt-0.5">
                {SITE_INFO.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="flex items-center gap-1.5 font-medium text-[#14100c] tabular-nums transition-colors hover:text-[#946819]"
                  >
                    <Phone size={12} className="text-[#946819]" aria-hidden="true" />
                    <span>{ph}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="flex items-center gap-1.5 font-medium text-[#14100c] transition-colors hover:text-[#946819]"
                >
                  <Mail size={12} className="text-[#946819]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                {SITE_INFO.websites.map((w) => (
                  <a
                    key={w.href}
                    href={w.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-medium text-[#946819] hover:underline hover:underline-offset-4"
                  >
                    <span>{w.label}</span>
                    <ExternalLink size={11} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hairline-rule mt-10 mb-5" aria-hidden="true" />

        <div className="flex flex-col items-start justify-between gap-2 text-xs text-[#645c53] sm:flex-row sm:items-center">
          <p>© {year} {SITE_INFO.brand} ({SITE_INFO.legalEntity}). All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/privacy-policy"
              className="font-medium text-[#645c53] transition-colors hover:text-[#946819] hover:underline hover:underline-offset-4"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <span>Innovation Today. Legacy Tomorrow.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
