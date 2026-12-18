"use client";

import { useEffect } from "react";

const INTERACTIVE_SELECTOR = ".wood-btn-primary, .wood-btn-secondary, .wood-tab-3d";

/**
 * Per-element 3D cursor-reactive specular shine & subtle physical tilt physics
 * strictly for sculpted 24K gold buttons and marble 3D selector tabs (no page-wide cursor shadow).
 */
export function MarbleSpecularField() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let activeEl: HTMLElement | null = null;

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
      const nx = (x / rect.width - 0.5) * 2;
      const ny = (y / rect.height - 0.5) * 2;
      const angle = (Math.atan2(ny, nx) * 180) / Math.PI + 135;

      const isBtn =
        el.classList.contains("wood-btn-primary") ||
        el.classList.contains("wood-btn-secondary");
      const maxTilt = el.hasAttribute("data-no-tilt") ? 0 : isBtn ? 5.5 : 4.2;

      el.style.setProperty("--lx", `${px.toFixed(1)}%`);
      el.style.setProperty("--ly", `${py.toFixed(1)}%`);
      el.style.setProperty("--light-deg", `${angle.toFixed(1)}deg`);
      el.style.setProperty("--rx", `${(-ny * maxTilt).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(nx * maxTilt).toFixed(2)}deg`);
      el.style.setProperty("--lit", "1");
    };

    const onPointerMove = (e: PointerEvent) => {
      const target =
        e.target instanceof Element
          ? (e.target.closest(INTERACTIVE_SELECTOR) as HTMLElement | null)
          : null;
      if (target !== activeEl) {
        resetElement(activeEl);
        activeEl = target;
      }
      if (activeEl) {
        updateElementLighting(activeEl, e.clientX, e.clientY);
      }
    };

    const onReset = () => {
      resetElement(activeEl);
      activeEl = null;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onReset, { passive: true });
    window.addEventListener("blur", onReset, { passive: true });
    window.addEventListener("scroll", onReset, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onReset);
      window.removeEventListener("blur", onReset);
      window.removeEventListener("scroll", onReset);
      resetElement(activeEl);
    };
  }, []);

  return null;
}
