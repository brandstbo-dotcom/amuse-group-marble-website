"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface TiltWoodCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  surface?: "walnut" | "teak" | "fluted" | "oak" | "gallery" | "stone";
  extruded?: boolean;
  className?: string;
}

/**
 * Crisp editorial architectural frame card (clean hairline border, subtle gallery shadow,
 * refined hover elevation without gimmicky 3D wobble or dark wooden textures).
 */
export function TiltWoodCard({
  children,
  surface = "gallery",
  extruded = false,
  className,
  ...rest
}: TiltWoodCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]",
        surface === "stone" || surface === "fluted" ? "surface-stone" : "surface-gallery",
        extruded ? "gallery-card-elevated" : "gallery-card",
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
