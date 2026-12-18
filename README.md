# Amuse Group — Official Website

**Building Tomorrow's Luxury Today** · *Amuse International Pvt. Ltd.*

An architectural, tactile, 3D-interactive web showcase for **Amuse Group** — crafted in a smoked American walnut, Burmese teak, European white oak, and burnished antique brass design language, engineered for ultra-fast performance and complete SEO readiness.

## Key Highlights

- **Full-Bleed Compressed Homepage Intro Reel** (`/public/video/amuse-intro.mp4`): ~45-second English brand film featuring an Indian luxury commercial voiceover (Gemini 2.5 Pro TTS — Kore) and cinematic architectural visuals, framed inside a carved walnut-and-brass proscenium with instant WebP poster (`hero-poster.webp`), WebVTT captions, inline mute/pause controls, and a full-screen cinema modal.
- **Interactive 3D PBR Material Turntable** (`Three.js` + `RoomEnvironment`): Drag-to-orbit calibrated walnut-and-brass plinth showcasing 8 bespoke architectural 3D models — Marble Slab Trio, swinging Fluted Walnut Pivot Doors, Monolithic Kitchen Island, Illuminated Walk-In Wardrobe, **Exploded 3-Ply Engineered Wooden Flooring Plank**, Backlit Wayfinding Monolith, Cascading Brass-and-Crystal Chandelier, and Parametric Terracotta/FRP Facade Pavilion.
- **Interactive 3D Carved Walnut & Brass Globe**: Drag-to-orbit global sourcing globe with animated golden trade arcs linking India to China, Italy, Spain, Greece, Turkey, Oman, and Malaysia / Southeast Asia — paired with on-ground partner profiles.
- **3D Tactile Wooden UI & Carved Icons**: Seamless tileable WebP wood-grain & marble textures (`walnut-dark`, `teak-veneer`, `honey-oak`, `fluted-walnut`, `wood-bump`, `marble-calacatta`, `marble-nero`, `marble-rosso`), extruded 3D wooden tabs with perspective-flipping panels, pointer-tracked 3D tilt cards, mechanical bevel buttons, and recessed carved wooden medallions around every UI icon.
- **Engineering Deep-Dives**:
  - 6-Stage **Marble Cut-to-Size (C2S)** Quarry-to-Tile Journey
  - **A-Muse Modular Door Engineering** (Core Infillings, Multi-Chamber Frames, Export Crating)
  - **Wooden Flooring Systems** (Engineered 3-Ply, Solid Hardwood, Laminated, SPC) with finish swatches
  - **Facade Systems** (Terracotta, FRP, Quick Fix, Aluminium)
  - **Factories & Machinery** (China Millworks / KIWAAD, Chittorgarh Stone Plant, Clapa Floor Master)
- **Dual Google Maps Contact & Quote Builder**: Instant 3D tab switcher between **Head Office — Faridabad** and **Registered Office — Gurugram**, plus a validated inquiry form with pre-filled email draft handoff and one-click copy-brief.
- **SEO & Performance Ready**: 100% WebP media, Next.js static export (`output: 'export'`), OpenGraph/Twitter metadata, `sitemap.xml`, `robots.txt`, web manifest, and JSON-LD (`Organization`, dual `HomeAndConstructionBusiness`, `VideoObject`, `FAQPage`).
- **CapCut-Editable Video Project**: See `video-production/README-CAPCUT.md` for the script, SRT subtitles, FCPXML, and editable CapCut Desktop draft project.

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + custom PBR wooden/brass CSS architecture
- **3D WebGL:** Three.js (`MeshStandardMaterial`, `MeshPhysicalMaterial`, offline `RoomEnvironment`)
- **Motion:** Framer Motion + GPU-composited CSS transitions
- **Typography:** Cormorant Garamond (display) + Plus Jakarta Sans (body)

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run typecheck
npm run build
```

Static output is emitted to `out/`, ready for Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
