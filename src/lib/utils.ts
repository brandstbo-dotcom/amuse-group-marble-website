import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Resolves a public/ asset path so images, textures, captions, and video load
 * reliably both at root (localhost / custom domain) and under a GitHub Pages
 * project subpath (e.g. /amuse-group-website).
 */
export function asset(path: string): string {
  if (!path) return path;
  if (/^(https?:|data:|blob:|mailto:|tel:|#)/.test(path)) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (BASE_PATH && normalized.startsWith(`${BASE_PATH}/`)) return normalized;
  return `${BASE_PATH}${normalized}`;
}
