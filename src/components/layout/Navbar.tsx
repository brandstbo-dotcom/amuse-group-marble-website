"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Phone, Mail } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { asset, cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Collections", href: "#collections" },
  { label: "Catalogs", href: "#catalogs" },
  { label: "Engineering", href: "#engineering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Factories", href: "#factories" },
  { label: "Global Network", href: "#global-network" },
  { label: "Contact", href: "#inquiry-form" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, y / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
          scrolled
            ? "border-b border-[#c59638]/28 bg-white/95 shadow-[0_12px_34px_-22px_rgba(148,104,22,0.34)] backdrop-blur-md"
            : "border-b border-[#c59638]/18 bg-[#fffdf9]/86 backdrop-blur-md"
        )}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-4 px-4 sm:h-[76px] sm:px-6 lg:px-10">
          {/* Official Clickable Emblem + Editorial Serif Wordmark */}
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap rounded-lg py-1"
            aria-label="Amuse Group — Back to top"
          >
            <img
              src={asset("/images/amuse-emblem.webp")}
              alt="Amuse Group official emblem"
              width={52}
              height={32}
              className="h-8 w-auto shrink-0 object-contain transition-transform duration-200 group-hover:scale-105 sm:h-9"
            />
            <span className="flex flex-col justify-center leading-none">
              <span className="font-display text-xl font-semibold tracking-[0.02em] text-[#14100c] sm:text-[1.45rem]">
                Amuse Group
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#7e5b24]">
                Amuse International
              </span>
            </span>
          </a>

          {/* Clean Right-Aligned Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1.5"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative whitespace-nowrap px-2.5 py-2 text-[13px] font-medium tracking-[0.01em] text-[#3f3933] transition-colors duration-150 after:absolute after:bottom-1 after:left-2.5 after:right-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-[#b88424] after:transition-transform after:duration-200 hover:text-[#14100c] hover:after:scale-x-100 xl:px-3.5 xl:text-[13.5px] xl:after:left-3.5 xl:after:right-3.5"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile / Tablet Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="wood-btn-primary h-11 w-11 rounded-xl p-0 lg:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {/* Shimmering 24K champagne-gold scroll-progress indicator */}
        <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#9e6e1a] via-[#f1cf77] to-[#c7912c]"
            style={{ transform: `scaleX(${progress.toFixed(4)})` }}
          />
        </div>
      </header>

      {/* Mobile Gallery Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[70] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
        >
          <div
            className="absolute inset-0 bg-[#14100c]/45 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            className="absolute right-0 top-0 flex h-full w-[min(86vw,360px)] flex-col overflow-y-auto border-l border-[#c59638]/25 bg-[#fdfbf7] p-6 shadow-2xl"
            style={{
              paddingTop: "max(1.5rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex items-center justify-between border-b border-[#c59638]/20 pb-4">
              <a
                href="#top"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <img
                  src={asset("/images/amuse-emblem.webp")}
                  alt="Amuse Group"
                  width={38}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
                <span className="font-display text-xl font-semibold text-[#14100c]">
                  Amuse Group
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="wood-btn-secondary h-11 w-11 rounded-xl p-0"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="mt-4 flex flex-col divide-y divide-[#c59638]/14" aria-label="Mobile navigation">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center justify-between py-2.5 text-base font-medium text-[#14100c] transition-colors hover:text-[#946819]"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-sm text-[#946819]">
                      0{idx + 1}
                    </span>
                    <span>{link.label}</span>
                  </span>
                  <ArrowUpRight size={16} className="text-[#946819]" aria-hidden="true" />
                </a>
              ))}
            </nav>

            <div className="mt-auto space-y-2.5 border-t border-[#c59638]/20 pt-5 text-xs text-[#4a433c]">
              <div className="flex flex-col gap-1.5">
                {SITE_INFO.phones.map((ph) => (
                  <a
                    key={ph}
                    href={`tel:${ph.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 font-medium text-[#14100c] hover:text-[#946819]"
                  >
                    <Phone size={13} className="text-[#946819]" aria-hidden="true" />
                    <span>{ph}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 font-medium text-[#14100c] hover:text-[#946819]"
                >
                  <Mail size={13} className="text-[#946819]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>
              <p className="pt-1 text-[11px] leading-relaxed text-[#645c53]">
                Amuse International Pvt. Ltd. · Strategic sourcing across 8 nations.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
