"use client";

import React, { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  ".wood-btn-primary, .wood-btn-secondary, .wood-tab-3d, .gallery-card, .gallery-card-elevated";

/**
 * Global GPU-accelerated 3D cursor-reactive lighting & realistic specular shine physics.
 * 1. Projects a spring-smoothed warm champagne-gold studio caustic over the Calacatta Gold marble canvas.
 * 2. Tracks local pointer coordinates on buttons, 3D selector tabs, and marble cards to drive
 *    real-time specular hotspots, anisotropic sheen angles, golden rim illumination, and subtle 3D tilt.
 */
export function MarbleSpecularField() {
  const causticRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    const caustic = causticRef.current;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.35;
    let curX = targetX;
    let curY = targetY;
    let targetOp = 0;
    let curOp = 0;
    let activeEl: HTMLElement | null = null;
    let rafId = 0;

    const resetElement = (el: HTMLElement | null) => {
      if (!el) return;
      el.style.setProperty("--lit", "0");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    const updateElementLighting = (el: HTMLElement, clientX: number, clientY: number) => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const nx = (x / rect.width - 0.5) * 2; // -1..1
      const ny = (y / rect.height - 0.5) * 2; // -1..1

      const angle = (Math.atan2(ny, nx) * 180) / Math.PI + 135;

      const isBtn =
        el.classList.contains("wood-btn-primary") ||
        el.classList.contains("wood-btn-secondary");
      const isTab = el.classList.contains("wood-tab-3d");
      const noTilt =
        el.hasAttribute("data-no-tilt") ||
        (!isBtn && !isTab && (el.querySelector("canvas, iframe, video") !== null));

      let maxTilt = 0;
      if (!noTilt) {
        if (isBtn) maxTilt = 5.5;
        else if (isTab) maxTilt = 4.2;
        else maxTilt = 0.85;
      }

      const rx = (-ny * maxTilt).toFixed(2);
      const ry = (nx * maxTilt).toFixed(2);

      el.style.setProperty("--lx", `${px.toFixed(1)}%`);
      el.style.setProperty("--ly", `${py.toFixed(1)}%`);
      el.style.setProperty("--light-deg", `${angle.toFixed(1)}deg`);
      el.style.setProperty("--rx", `${rx}deg`);
      el.style.setProperty("--ry", `${ry}deg`);
      el.style.setProperty("--lit", "1");
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      targetOp = 1;

      const target = e.target instanceof Element ? (e.target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null) : null;
      if (target !== activeEl) {
        resetElement(activeEl);
        activeEl = target;
      }
      if (activeEl) {
        updateElementLighting(activeEl, e.clientX, e.clientY);
      }
    };

    const onPointerLeaveWindow = () => {
      targetOp = 0;
      resetElement(activeEl);
      activeEl = null;
    };

    const onScroll = () => {
      if (activeEl) {
        resetElement(activeEl);
        activeEl = null;
      }
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      curX += (targetX - curX) * 0.14;
      curY += (targetY - curY) * 0.14;
      curOp += (targetOp - curOp) * 0.1;

      if (caustic) {
        caustic.style.setProperty("--mx", `${curX.toFixed(1)}px`);
        caustic.style.setProperty("--my", `${curY.toFixed(1)}px`);
        caustic.style.opacity = curOp.toFixed(3);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeaveWindow, { passive: true });
    window.addEventListener("blur", onPointerLeaveWindow, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    tick();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeaveWindow);
      window.removeEventListener("blur", onPointerLeaveWindow);
      window.removeEventListener("scroll", onScroll);
      resetElement(activeEl);
    };
  }, []);

  return (
    <div
      ref={causticRef}
      aria-hidden="true"
      className="marble-cursor-caustic"
      style={{ opacity: 0 }}
    />
  );
}
