"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface WoodenIconProps {
  icon: LucideIcon;
  size?: "sm" | "md" | "lg";
  variant?: "walnut" | "oak" | "brass" | "stone" | "ink";
  shape?: "rounded" | "circle";
  className?: string;
  iconClassName?: string;
}

const SIZE_MAP = {
  sm: { box: "h-8 w-8", glyph: 15 },
  md: { box: "h-10 w-10", glyph: 18 },
  lg: { box: "h-12 w-12", glyph: 21 },
};

/**
 * Refined architectural hairline icon badge (clean alabaster/stone/bronze housing,
 * keeping wood grain reserved strictly for interactive buttons and tactile selector tabs).
 */
export function WoodenIcon({
  icon: Icon,
  size = "md",
  variant = "stone",
  shape = "rounded",
  className,
  iconClassName,
}: WoodenIconProps) {
  const { box, glyph } = SIZE_MAP[size];

  const isDarkContext = variant === "oak";
  const isAccent = variant === "brass";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center border transition-colors duration-200",
        box,
        shape === "circle" ? "rounded-full" : "rounded-lg",
        isDarkContext
          ? "border-[#f6efe4]/28 bg-[#f6efe4]/10 text-[#f3d497]"
          : isAccent
            ? "border-[#8c662e]/30 bg-[#f6efe4] text-[#7c5822]"
            : "border-[#1c1612]/12 bg-[#f5f2ed] text-[#2a211b]",
        className
      )}
    >
      <Icon size={glyph} strokeWidth={1.65} className={iconClassName} />
    </span>
  );
}

export function WoodSvgDefs() {
  return null;
}
