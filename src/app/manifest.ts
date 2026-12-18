import type { MetadataRoute } from "next";
import { asset } from "@/lib/utils";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Amuse Group — White & Gold Marble Edition",
    short_name: "Amuse Marble",
    description:
      "Building Tomorrow's Luxury Today — White & Gold Marble Edition featuring imported marble, modular doors, bespoke kitchens, wardrobes, flooring, signage, lighting & facades.",
    start_url: asset("/"),
    display: "standalone",
    background_color: "#fdfbf7",
    theme_color: "#fdfbf7",
    icons: [
      {
        src: asset("/icon.png"),
        sizes: "256x256",
        type: "image/png",
      },
    ],
  };
}
