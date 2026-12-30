"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, Volume2, VolumeX, Pause, X } from "lucide-react";
import { HERO_METRICS } from "@/lib/data";
import { asset } from "@/lib/utils";

const VIDEO_SRC = "/video/amuse-intro.mp4?v=4";
const VTT_SRC = "/video/amuse-intro.vtt?v=4";
const POSTER_SRC = "/images/hero-poster.webp";

export function HeroSection() {
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const [modalNeedsUnmute, setModalNeedsUnmute] = useState(false);

  const toggleMute = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    const nextMuted = !v.muted;
    v.muted = nextMuted;
    v.volume = 1;
    setMuted(nextMuted);
    if (!nextMuted) {
      // Restart from 0:00 if we were near the end so the viewer gets the full VO + score
      if (v.duration && v.currentTime > v.duration - 6) {
        v.currentTime = 0;
      }
      v.play().then(() => setPlaying(true)).catch(() => {
        v.muted = true;
        setMuted(true);
      });
    }
  };

  const togglePlay = () => {
    const v = bgVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  /**
   * Starts the cinema film synchronously inside the user's click gesture so
   * Chrome, Safari, macOS, and iOS reliably play with both voiceover and music unmuted.
   */
  const openCinema = () => {
    const bg = bgVideoRef.current;
    if (bg) {
      bg.pause();
      bg.muted = true;
      setMuted(true);
      setPlaying(false);
    }
    setModalNeedsUnmute(false);
    setCinemaOpen(true);

    const mv = modalVideoRef.current;
    if (mv) {
      try {
        mv.currentTime = 0;
      } catch {
        // Metadata may still be priming on first tap; play starts at 0 automatically
      }
      mv.muted = false;
      mv.volume = 1;
      const p = mv.play();
      if (p && typeof p.catch === "function") {
        p.then(() => {
          if (mv.muted) setModalNeedsUnmute(true);
        }).catch(() => {
          // Strict autoplay fallback: surface an explicit unmute button instead of staying silently muted
          mv.muted = true;
          setModalNeedsUnmute(true);
          mv.play().catch(() => {});
        });
      }
    }
  };

  const enableModalSound = () => {
    const mv = modalVideoRef.current;
    if (!mv) return;
    mv.muted = false;
    mv.volume = 1;
    mv.play().then(() => setModalNeedsUnmute(false)).catch(() => {});
  };

  const closeCinema = useCallback(() => {
    setCinemaOpen(false);
    setModalNeedsUnmute(false);
    const mv = modalVideoRef.current;
    if (mv) {
      mv.pause();
      mv.muted = true;
    }
    const bg = bgVideoRef.current;
    if (bg) {
      bg.muted = true;
      setMuted(true);
      bg.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (!cinemaOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCinema();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [cinemaOpen, closeCinema]);

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-[84px] pb-8 sm:pt-[90px] sm:pb-10 lg:pt-[92px] lg:pb-10"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* Clean Full-Bleed Architectural Video Stage (zero wooden border/rivets) */}
        <div className="gallery-card-elevated relative flex min-h-[68svh] max-h-[820px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#110d0a] sm:min-h-[75svh] sm:rounded-3xl lg:min-h-[78svh]">
          <video
            ref={bgVideoRef}
            className="absolute inset-0 h-full w-full object-cover object-center"
            src={asset(VIDEO_SRC)}
            poster={asset(POSTER_SRC)}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="Amuse Group brand film with voiceover and cinematic score"
          >
            <track
              kind="captions"
              src={asset(VTT_SRC)}
              srcLang="en"
              label="English captions"
            />
          </video>

          {/* Balanced editorial dark scrim for effortless contrast over bright marble & timber shots */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(14,11,9,0.48) 0%, rgba(14,11,9,0.16) 36%, rgba(14,11,9,0.52) 68%, rgba(12,9,7,0.86) 100%)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 68% 58% at 16% 78%, rgba(12,9,7,0.62) 0%, transparent 66%)",
            }}
          />

          {/* Top Bar: Minimal hairline location note + inline wooden audio/play controls */}
          <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-4 sm:px-8 sm:pt-7 lg:px-12 lg:pt-9">
            <p className="inline-flex min-w-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/18 bg-[#120e0b]/58 px-3.5 py-2 text-[11px] font-medium tracking-[0.05em] text-[#f5efe6] backdrop-blur-md sm:gap-2.5 sm:px-4 sm:text-xs">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#e6be78]" aria-hidden="true" />
              <span className="hidden lg:inline">Strategic sourcing across India, Europe, China &amp; the Middle East</span>
              <span className="hidden sm:inline lg:hidden">India · Europe · China · Middle East</span>
              <span className="sm:hidden">8-nation sourcing</span>
            </p>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="wood-btn-primary h-11 w-11 rounded-full p-0"
                aria-label={playing ? "Pause intro video" : "Play intro video"}
                title={playing ? "Pause film" : "Play film"}
              >
                {playing ? <Pause size={15} /> : <Play size={15} className="translate-x-[1px]" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                className="wood-btn-primary inline-flex h-11 items-center gap-2 rounded-full px-3.5 text-xs sm:px-4"
                aria-label={muted ? "Unmute voiceover and music" : "Mute video audio"}
              >
                {muted ? (
                  <VolumeX size={15} className="text-[#1a1104]" aria-hidden="true" />
                ) : (
                  <Volume2 size={15} className="text-[#1a1104]" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{muted ? "Unmute audio" : "Audio on"}</span>
              </button>
            </div>
          </div>

          {/* Bottom Editorial Headline + Single Primary Wooden Film CTA */}
          <div className="relative z-10 mt-auto max-w-4xl px-4 pb-6 pt-16 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
            <h1 className="font-display text-[clamp(2.45rem,5.8vw,5.25rem)] font-medium leading-[0.98] tracking-[-0.025em] text-[#fbf8f3] drop-shadow-[0_6px_28px_rgba(0,0,0,0.48)]">
              Building Tomorrow&apos;s
              <br className="hidden md:inline" />{" "}
              <span className="italic font-normal">Luxury</span> Today
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#ece5da] sm:mt-5 sm:text-base lg:text-[17px]">
              Rare imported marble, pre-assembled modular wooden doors, bespoke European kitchens, wardrobes, engineered wooden flooring, architectural signage, strategic sourced products, furnitures, and 360° advertising solutions.
            </p>

            <div className="mt-6 sm:mt-8">
              <button
                type="button"
                onClick={openCinema}
                className="wood-btn-primary rounded-xl px-6 py-3.5 text-sm sm:px-7 sm:py-4 sm:text-[15px]"
              >
                <Play size={16} fill="currentColor" aria-hidden="true" />
                <span>Watch brand film</span>
              </button>
            </div>
          </div>
        </div>

        {/* Crisp Architectural Hairline Key Metrics Strip */}
        <div className="surface-gallery gallery-card mt-6 grid grid-cols-2 divide-x divide-[#14100c]/10 overflow-hidden rounded-2xl lg:grid-cols-4">
          {HERO_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`px-5 py-5 sm:px-7 sm:py-6 ${idx >= 2 ? "border-t border-[#14100c]/10 lg:border-t-0" : ""}`}
            >
              <p className="font-display text-3xl font-semibold leading-none tracking-[-0.02em] text-[#14100c] tabular-nums sm:text-4xl lg:text-[2.65rem]">
                {item.value}
              </p>
              <p className="mt-2 text-xs leading-snug text-[#574f47] sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Persistent-Mounted Cinema Lightbox (preserves synchronous user gesture for unmuted VO + music on iOS/Safari/Chrome) */}
      <div
        className={
          cinemaOpen
            ? "fixed inset-0 z-[80] flex items-center justify-center bg-[#0f0c09]/92 p-4 backdrop-blur-md sm:p-6"
            : "pointer-events-none fixed inset-0 -z-10 hidden"
        }
        role="dialog"
        aria-modal="true"
        aria-hidden={!cinemaOpen}
        aria-label="Amuse Group brand film with voiceover and music"
        onClick={closeCinema}
      >
        <div
          className="relative w-full max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-[#16120e] p-3 shadow-2xl sm:rounded-3xl sm:p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="mb-3 flex items-center justify-between gap-3 px-1">
            <div className="flex min-w-0 items-center gap-3">
              <img
                src={asset("/images/amuse-emblem.webp")}
                alt=""
                width={32}
                height={20}
                className="h-5 w-auto shrink-0 object-contain"
              />
              <span className="truncate font-display text-lg font-medium text-[#fbf8f3] sm:text-xl">
                Amuse Group — Strategic Sourcing Film
              </span>
            </div>
            <button
              type="button"
              onClick={closeCinema}
              className="wood-btn-secondary h-11 w-11 shrink-0 rounded-xl p-0"
              aria-label="Close video player"
            >
              <X size={18} />
            </button>
          </div>

          <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black sm:rounded-2xl">
            <video
              ref={modalVideoRef}
              className="h-full w-full object-contain"
              src={asset(VIDEO_SRC)}
              poster={asset(POSTER_SRC)}
              controls
              playsInline
              preload="auto"
              onVolumeChange={(e) => {
                const v = e.currentTarget;
                if (!v.muted && v.volume > 0) setModalNeedsUnmute(false);
              }}
            >
              <track
                kind="captions"
                src={asset(VTT_SRC)}
                srcLang="en"
                label="English"
                default
              />
            </video>

            {cinemaOpen && modalNeedsUnmute && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/45">
                <button
                  type="button"
                  onClick={enableModalSound}
                  className="wood-btn-primary rounded-xl px-6 py-3.5 text-sm sm:text-base"
                >
                  <Volume2 size={18} aria-hidden="true" />
                  <span>Tap to unmute</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
