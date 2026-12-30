import type { MetadataRoute } from "next";
import { SITE_INFO } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_INFO.url}/`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_INFO.url}/privacy-policy/`,
      lastModified: new Date("2026-12-30"),
      changeFrequency: "yearly",
      priority: 0.4,
    },
  ];
}
