export type DivisionId =
  | "marble"
  | "doors"
  | "kitchens"
  | "wardrobes"
  | "flooring"
  | "signage"
  | "strategic-sourced"
  | "furniture"
  | "advertisement";

export interface Division {
  id: DivisionId;
  index: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  originsOrTypes: string[];
  notableClients: string[];
  turntableCaption: string;
  turntableDetail: string;
  catalogSlugs: string[];
}

export interface CatalogItem {
  slug: string;
  title: string;
  category: string;
  description: string;
  pages: number;
  sizeMB: string;
  pdf: string;
  cover: string;
  previews: string[];
  divisions: DivisionId[];
}

export const SITE_INFO = {
  brand: "Amuse Group",
  legalEntity: "Amuse International Pvt. Ltd.",
  tagline: "Building Tomorrow's Luxury Today",
  subTagline: "Strategic Sourcing Journey",
  email: "info@amusegroup.in",
  phones: ["+91 99587 97259", "+91 99114 99945"],
  websites: [
    { label: "www.woodmarksurfaces.com", href: "https://woodmarksurfaces.com/" },
    { label: "www.kiwaad.com", href: "https://www.kiwaad.com/" },
    { label: "www.papersipcompany.com", href: "https://papersipcompany.com/" },
  ],
  url: "https://brandstbo-dotcom.github.io/amuse-group-marble-website",
  presenceCountries: [
    "India",
    "China",
    "Italy",
    "Greece",
    "Turkey",
    "Oman",
    "Malaysia",
    "Spain",
  ],
  offices: [
    {
      id: "faridabad",
      label: "Head Office — Faridabad",
      shortLabel: "Faridabad HQ",
      address: "A 2617, Greenfields Colony, Faridabad, Haryana – 121003, India",
      city: "Faridabad, Delhi NCR",
      pin: "121003",
      phone: "+91 99587 97259",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      lat: 28.46217,
      lng: 77.29626,
      mapEmbedUrl:
        "https://www.google.com/maps?q=A+2617,+Greenfields+Colony,+Faridabad,+Haryana+121003,+India&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=A+2617,+Greenfields+Colony,+Faridabad,+Haryana+121003,+India",
    },
  ],
};

export const CATALOGS: CatalogItem[] = [
  {
    slug: "amuse-company-profile",
    title: "Amuse Group Company Profile",
    category: "Marble & Corporate Overview",
    description:
      "Complete architectural sourcing profile spanning imported Italian & exotic marble, CNC Cut-to-Size stone processing, modular doors, cabinetry, flooring, and our global operations.",
    pages: 47,
    sizeMB: "3.7 MB",
    pdf: "/catalogs/amuse-company-profile.pdf",
    cover: "/images/catalogs/amuse-company-profile/cover.webp",
    previews: [
      "/images/catalogs/amuse-company-profile/cover.webp",
      "/images/catalogs/amuse-company-profile/preview-1.webp",
      "/images/catalogs/amuse-company-profile/preview-2.webp",
      "/images/catalogs/amuse-company-profile/preview-3.webp",
    ],
    divisions: ["marble", "kitchens", "wardrobes"],
  },
  {
    slug: "kiwaad-doors-portfolio",
    title: "KIWAAD Modular Doors Portfolio",
    category: "Modular Door Systems",
    description:
      "Pre-assembled modular wooden, veneer, high-gloss, WPC, HPL, LVL, and steel-wooden door systems engineered with multi-chamber frames and acoustic core infillings.",
    pages: 55,
    sizeMB: "3.1 MB",
    pdf: "/catalogs/kiwaad-doors-portfolio.pdf",
    cover: "/images/catalogs/kiwaad-doors-portfolio/cover.webp",
    previews: [
      "/images/catalogs/kiwaad-doors-portfolio/cover.webp",
      "/images/catalogs/kiwaad-doors-portfolio/preview-1.webp",
      "/images/catalogs/kiwaad-doors-portfolio/preview-2.webp",
      "/images/catalogs/kiwaad-doors-portfolio/preview-3.webp",
    ],
    divisions: ["doors"],
  },
  {
    slug: "woodmark-surfaces-catalog",
    title: "Woodmark Surfaces Catalog",
    category: "Wooden Flooring & Surfaces",
    description:
      "Architectural engineered wooden flooring, solid hardwood, laminated planks, SPC waterproof collections, and designer interior surfaces for global developments.",
    pages: 124,
    sizeMB: "5.4 MB",
    pdf: "/catalogs/woodmark-surfaces-catalog.pdf",
    cover: "/images/catalogs/woodmark-surfaces-catalog/cover.webp",
    previews: [
      "/images/catalogs/woodmark-surfaces-catalog/cover.webp",
      "/images/catalogs/woodmark-surfaces-catalog/preview-1.webp",
      "/images/catalogs/woodmark-surfaces-catalog/preview-2.webp",
      "/images/catalogs/woodmark-surfaces-catalog/preview-3.webp",
    ],
    divisions: ["flooring", "kitchens", "wardrobes"],
  },
  {
    slug: "sourcing-excellence-china",
    title: "Sourcing Excellence from China",
    category: "Strategic Sourced Products",
    description:
      "Factory-direct turnkey procurement covering bespoke modular kitchens, architectural fixtures, decorative greenery, robotic equipment, and wellness hardware.",
    pages: 15,
    sizeMB: "1.2 MB",
    pdf: "/catalogs/sourcing-excellence-china.pdf",
    cover: "/images/catalogs/sourcing-excellence-china/cover.webp",
    previews: [
      "/images/catalogs/sourcing-excellence-china/cover.webp",
      "/images/catalogs/sourcing-excellence-china/preview-1.webp",
      "/images/catalogs/sourcing-excellence-china/preview-2.webp",
      "/images/catalogs/sourcing-excellence-china/preview-3.webp",
    ],
    divisions: ["marble", "kitchens", "wardrobes", "strategic-sourced"],
  },
  {
    slug: "amuse-lighting-portfolio",
    title: "Architectural Lighting Portfolio",
    category: "Strategic Sourced Products",
    description:
      "Bespoke hotel lobby chandeliers, linear architectural luminaires, and sculptural brass-and-crystal lighting engineered in association with Kinglong Lighting.",
    pages: 89,
    sizeMB: "6.6 MB",
    pdf: "/catalogs/amuse-lighting-portfolio.pdf",
    cover: "/images/catalogs/amuse-lighting-portfolio/cover.webp",
    previews: [
      "/images/catalogs/amuse-lighting-portfolio/cover.webp",
      "/images/catalogs/amuse-lighting-portfolio/preview-1.webp",
      "/images/catalogs/amuse-lighting-portfolio/preview-2.webp",
      "/images/catalogs/amuse-lighting-portfolio/preview-3.webp",
    ],
    divisions: ["strategic-sourced"],
  },
  {
    slug: "amuse-sculptures",
    title: "Amuse Sculptures Catalog",
    category: "Strategic Sourced Products",
    description:
      "Monumental mirror-polished stainless steel, plated gold geometric, and custom outdoor landmark sculptures crafted for plazas, resorts, and grand atriums.",
    pages: 14,
    sizeMB: "1.7 MB",
    pdf: "/catalogs/amuse-sculptures.pdf",
    cover: "/images/catalogs/amuse-sculptures/cover.webp",
    previews: [
      "/images/catalogs/amuse-sculptures/cover.webp",
      "/images/catalogs/amuse-sculptures/preview-1.webp",
      "/images/catalogs/amuse-sculptures/preview-2.webp",
      "/images/catalogs/amuse-sculptures/preview-3.webp",
    ],
    divisions: ["strategic-sourced"],
  },
  {
    slug: "amuse-articrafts",
    title: "Articrafts & Décor Catalog",
    category: "Strategic Sourced Products",
    description:
      "Curated artisanal décor accents, luxury hotel tabletop installations, and architectural objets sourced directly from specialist workshops.",
    pages: 19,
    sizeMB: "1.5 MB",
    pdf: "/catalogs/amuse-articrafts.pdf",
    cover: "/images/catalogs/amuse-articrafts/cover.webp",
    previews: [
      "/images/catalogs/amuse-articrafts/cover.webp",
      "/images/catalogs/amuse-articrafts/preview-1.webp",
      "/images/catalogs/amuse-articrafts/preview-2.webp",
      "/images/catalogs/amuse-articrafts/preview-3.webp",
    ],
    divisions: ["strategic-sourced"],
  },
  {
    slug: "amuse-artificial-plants",
    title: "Artificial Plants & Vertical Gardens",
    category: "Strategic Sourced Products",
    description:
      "Lifelike maintenance-free botanical trees, living vertical green walls, and UV-resistant outdoor landscaping greenery for commercial and hospitality spaces.",
    pages: 29,
    sizeMB: "2.7 MB",
    pdf: "/catalogs/amuse-artificial-plants.pdf",
    cover: "/images/catalogs/amuse-artificial-plants/cover.webp",
    previews: [
      "/images/catalogs/amuse-artificial-plants/cover.webp",
      "/images/catalogs/amuse-artificial-plants/preview-1.webp",
      "/images/catalogs/amuse-artificial-plants/preview-2.webp",
      "/images/catalogs/amuse-artificial-plants/preview-3.webp",
    ],
    divisions: ["strategic-sourced"],
  },
  {
    slug: "amuse-indoor-furniture",
    title: "Indoor Furniture Collection",
    category: "Outdoors & Indoor Furnitures",
    description:
      "Contemporary luxury living sofas, marble dining tables, sculptural lounge chairs, and bespoke hospitality interior furniture.",
    pages: 103,
    sizeMB: "6.7 MB",
    pdf: "/catalogs/amuse-indoor-furniture.pdf",
    cover: "/images/catalogs/amuse-indoor-furniture/cover.webp",
    previews: [
      "/images/catalogs/amuse-indoor-furniture/cover.webp",
      "/images/catalogs/amuse-indoor-furniture/preview-1.webp",
      "/images/catalogs/amuse-indoor-furniture/preview-2.webp",
      "/images/catalogs/amuse-indoor-furniture/preview-3.webp",
    ],
    divisions: ["furniture"],
  },
  {
    slug: "amuse-office-furniture",
    title: "Office Furniture Catalog",
    category: "Outdoors & Indoor Furnitures",
    description:
      "Executive boardroom suites, ergonomic workstations, acoustic lounge pods, and commercial hospitality office seating.",
    pages: 134,
    sizeMB: "5.3 MB",
    pdf: "/catalogs/amuse-office-furniture.pdf",
    cover: "/images/catalogs/amuse-office-furniture/cover.webp",
    previews: [
      "/images/catalogs/amuse-office-furniture/cover.webp",
      "/images/catalogs/amuse-office-furniture/preview-1.webp",
      "/images/catalogs/amuse-office-furniture/preview-2.webp",
      "/images/catalogs/amuse-office-furniture/preview-3.webp",
    ],
    divisions: ["furniture"],
  },
  {
    slug: "amuse-street-furniture",
    title: "Street & Outdoor Furniture Catalog",
    category: "Outdoors & Indoor Furnitures",
    description:
      "Weather-resistant modern poolside loungers, architectural plaza benches, pergolas, planters, and resort outdoor collections.",
    pages: 58,
    sizeMB: "4.2 MB",
    pdf: "/catalogs/amuse-street-furniture.pdf",
    cover: "/images/catalogs/amuse-street-furniture/cover.webp",
    previews: [
      "/images/catalogs/amuse-street-furniture/cover.webp",
      "/images/catalogs/amuse-street-furniture/preview-1.webp",
      "/images/catalogs/amuse-street-furniture/preview-2.webp",
      "/images/catalogs/amuse-street-furniture/preview-3.webp",
    ],
    divisions: ["furniture"],
  },
  {
    slug: "papersip-signage-portfolio",
    title: "Papersip Signage Portfolio",
    category: "Architectural Signage & Media",
    description:
      "Illuminated architectural wayfinding totems, monolithic campus pylons, rooftop sky-signage, and mall environmental graphics.",
    pages: 52,
    sizeMB: "3.8 MB",
    pdf: "/catalogs/papersip-signage-portfolio.pdf",
    cover: "/images/catalogs/papersip-signage-portfolio/cover.webp",
    previews: [
      "/images/catalogs/papersip-signage-portfolio/cover.webp",
      "/images/catalogs/papersip-signage-portfolio/preview-1.webp",
      "/images/catalogs/papersip-signage-portfolio/preview-2.webp",
      "/images/catalogs/papersip-signage-portfolio/preview-3.webp",
    ],
    divisions: ["signage", "advertisement"],
  },
  {
    slug: "papersip-credentials",
    title: "Papersip Advertising Credentials",
    category: "Advertisement Services",
    description:
      "Full-spectrum 360° advertising agency credentials covering OOH billboards, unipoles, DOOH LED displays, print, radio, retail branding, wall murals, and live events.",
    pages: 22,
    sizeMB: "1.3 MB",
    pdf: "/catalogs/papersip-credentials.pdf",
    cover: "/images/catalogs/papersip-credentials/cover.webp",
    previews: [
      "/images/catalogs/papersip-credentials/cover.webp",
      "/images/catalogs/papersip-credentials/preview-1.webp",
      "/images/catalogs/papersip-credentials/preview-2.webp",
      "/images/catalogs/papersip-credentials/preview-3.webp",
    ],
    divisions: ["advertisement"],
  },
];

export const DIVISIONS: Division[] = [
  {
    id: "marble",
    index: "01",
    shortTitle: "Premium & Exotic Marble",
    title: "Premium & Imported Exotic Marble",
    subtitle: "The foundational stone — direct from global quarries",
    description:
      "Hand-selected natural marble and rare exotic slabs sourced directly from renowned quarries across India, Italy, Greece, Spain, Turkey, and Brazil. Delivered as flawless book-matched slabs or precision CNC Cut-to-Size (C2S) ready-to-lay tiles for luxury residences and landmark hospitality projects.",
    image: "/images/cat-marble.webp",
    imageAlt:
      "Amuse Group private marble gallery displaying Calacatta Gold, Rosso Levanto, and emerald marble slabs",
    highlights: [
      "Direct quarry sourcing — Botticino, Calacatta, onyx & rare veined slabs",
      "Vacuum-treated blocks (up to 5 simultaneously) before gang-sawing",
      "Oven-cured epoxy resin & automated line pre-polishing",
      "Proactive Cut-to-Size (C2S) CNC cutting for zero site wastage",
    ],
    originsOrTypes: ["India", "Italy", "Greece", "Spain", "Brazil", "Turkey"],
    notableClients: [
      "Luxury Residences",
      "5-Star Hospitality",
      "Signature Commercial Lobbies",
      "Landmark Developments",
    ],
    turntableCaption: "Sculptural Marble Slab Trio",
    turntableDetail:
      "Calacatta Gold, Nero Marquina & Rosso Levanto slabs framed in brushed 24K brass on a polished Calacatta plinth.",
    catalogSlugs: ["amuse-company-profile", "sourcing-excellence-china"],
  },
  {
    id: "doors",
    index: "02",
    shortTitle: "Modular Door Systems",
    title: "A-Muse Pre-Assembled Modular Door Systems",
    subtitle: "Acoustic comfort, seamless installation & architectural presence",
    description:
      "Engineered pre-assembled modular wooden and steel-wooden doors built for lasting acoustic comfort, dimensional stability, and rapid clean site installation. From grand double-leaf fluted veneer entrances to WPC, HPL, LVL, and louvered interior systems with bespoke core infillings.",
    image: "/images/cat-doors.webp",
    imageAlt:
      "Monumental double-leaf smoked walnut modular wooden entrance door with circular brushed brass handle",
    highlights: [
      "Pre-assembled factory-finished shutter & multi-chamber frame",
      "Veneer, High-Gloss Veneer, Steel-Wooden, WPC, HPL, LVL & Louvered",
      "Engineered solid wooden strip, tubular particleboard, acoustic foam & honeycomb cores",
      "Dedicated KIWAAD millwork export facility with crated protection",
    ],
    originsOrTypes: [
      "Veneer Doors",
      "Steel-Wooden",
      "High Gloss",
      "WPC",
      "Louvered",
      "HPL",
      "LVL",
    ],
    notableClients: [
      "High-Rise Towers",
      "Luxury Villas",
      "Hospitality Suites",
      "Healthcare Campuses",
    ],
    turntableCaption: "Fluted Walnut Pivot Entrance",
    turntableDetail:
      "Double-leaf book-matched fluted wooden door with circular solid-brass pull and recessed architectural portal.",
    catalogSlugs: ["kiwaad-doors-portfolio", "amuse-company-profile"],
  },
  {
    id: "kitchens",
    index: "03",
    shortTitle: "Bespoke Kitchen Cabinets",
    title: "European-Inspired Bespoke Kitchen Cabinets",
    subtitle: "The architectural heart of the home",
    description:
      "Ergonomic modular kitchen cabinetry that unites refined European minimalism with rich wood-grain veneers, matte lacquer, fluted island profiles, and intelligent storage systems — engineered for effortless daily performance across luxury residences and large developer towers.",
    image: "/images/cat-kitchens.webp",
    imageAlt:
      "Luxury European-inspired dark walnut bespoke modular kitchen with fluted island and marble waterfall countertop",
    highlights: [
      "Precision CNC-machined carcasses with automated edge-banding",
      "Warm wood veneer, matte charcoal, glass-front & lacquer finishes",
      "Soft-close European hardware & concealed ambient LED integration",
      "Turnkey batch sizing for multi-tower residential developments",
    ],
    originsOrTypes: [
      "Island Kitchens",
      "Parallel Galley",
      "L-Shaped",
      "Veneer & Fluted",
      "Matte Lacquer",
    ],
    notableClients: ["Bespoke Residences", "Residential Towers", "Penthouse Suites"],
    turntableCaption: "Monolithic Kitchen Island",
    turntableDetail:
      "Fluted wooden base topped with honed Calacatta waterfall stone and warm recessed cove lighting.",
    catalogSlugs: ["sourcing-excellence-china", "woodmark-surfaces-catalog", "amuse-company-profile"],
  },
  {
    id: "wardrobes",
    index: "04",
    shortTitle: "Luxury Wardrobes",
    title: "Custom Luxury Wardrobes & Dressing Rooms",
    subtitle: "Tailored millwork for every refined lifestyle",
    description:
      "Architectural hinged, sliding, bi-fold, and walk-in wardrobe systems pairing tactile wooden veneers and bronze-tinted glass shutters with precision-engineered hardware, glowing vertical LED channels, and bespoke interior organizers.",
    image: "/images/cat-wardrobes.webp",
    imageAlt:
      "Opulent walk-in walnut luxury wardrobe dressing room with warm linear LED shelf lighting and brass island",
    highlights: [
      "Full walk-in dressing pavilions, hinged & sleek profile sliding bays",
      "Integrated warm linear shelf LEDs & concealed soft-close hinges",
      "Accessory islands, pull-out shoe displays & lined drawer organizers",
      "Consistent factory finish accuracy across large villa & tower orders",
    ],
    originsOrTypes: [
      "Walk-In Closets",
      "Hinged Shutters",
      "Fluted Glass",
      "Center Islands",
      "Corner Units",
    ],
    notableClients: ["Luxury Residences", "Hospitality Suites", "Developer Towers"],
    turntableCaption: "Illuminated Dressing Pavilion",
    turntableDetail:
      "Open-bay wooden wardrobe with vertical warm amber LED rails, hanging rod, and floating drawer plinth.",
    catalogSlugs: ["sourcing-excellence-china", "woodmark-surfaces-catalog", "amuse-company-profile"],
  },
  {
    id: "flooring",
    index: "05",
    shortTitle: "Wooden Flooring",
    title: "Engineered, Solid, Laminate & SPC Wooden Flooring",
    subtitle: "Warm tones, wide planks & responsibly harvested wood",
    description:
      "Multi-layer engineered wooden flooring with real white oak veneer, classic solid hardwood, durable laminated planks, and waterproof SPC flooring — delivering natural underfoot warmth, micro-climate comfort, and rapid click-lock, glue-down, or floating installation.",
    image: "/images/cat-flooring.webp",
    imageAlt:
      "Sunlit luxury residence living room featuring wide-plank engineered European oak wooden flooring",
    highlights: [
      "3-ply cross-laid engineered structure resists humidity & warping",
      "Real white oak top wear layer sealed in multi-coat lacquer or oil",
      "Quick precision click-locking system — walk on immediately",
      "Naturally anti-allergenic & compatible with heated subfloors",
    ],
    originsOrTypes: [
      "Engineered 3-Ply",
      "Solid Hardwood",
      "Laminated",
      "SPC Waterproof",
    ],
    notableClients: [
      "Luxury Clubhouses",
      "Residential Corridors",
      "Hospitality Suites",
      "Executive Villas",
    ],
    turntableCaption: "Exploded 3-Ply Engineered Plank",
    turntableDetail:
      "Interactive exploded cross-section: White Oak top veneer, cross-laid wooden core, and transverse backing ply.",
    catalogSlugs: ["woodmark-surfaces-catalog"],
  },
  {
    id: "signage",
    index: "06",
    shortTitle: "Architectural Signage",
    title: "Custom Architectural & Wayfinding Signage",
    subtitle: "Guiding visitors through iconic malls, hotels & campuses",
    description:
      "Bespoke wayfinding totems, illuminated sky-signage, monolith pylons, and architectural branding installations merging crisp spatial legibility with enduring stone, brushed metal, warm wood, and weather-sealed LED engineering.",
    image: "/images/cat-signage.webp",
    imageAlt:
      "Illuminated architectural wayfinding totem in dark walnut and brushed brass inside a luxury hotel lobby",
    highlights: [
      "Interior directional totems, reception monoliths & tactile room markers",
      "High-rise illuminated rooftop & facade landmark lettering",
      "Exterior halo-lit stone & bronze campus identity pylons",
      "End-to-end environmental graphics, fabrication & site installation",
    ],
    originsOrTypes: [
      "Wayfinding Totems",
      "Sky Signage",
      "Monolith Pylons",
      "Halo-Lit Facade",
    ],
    notableClients: [
      "Luxury Malls",
      "5-Star Hotels",
      "Corporate Campuses",
      "Healthcare & Townships",
    ],
    turntableCaption: "Backlit Wayfinding Monolith",
    turntableDetail:
      "Walnut and matte-bronze architectural pylon with luminous warm halo channel and brass edge trim.",
    catalogSlugs: ["papersip-signage-portfolio"],
  },
  {
    id: "strategic-sourced",
    index: "07",
    shortTitle: "Strategic Sourced Products",
    title: "Strategic Sourced Architectural Products",
    subtitle: "Bespoke lighting, monumental sculptures, artefacts, greenery & smart hardware",
    description:
      "Factory-direct global sourcing of high-impact specialty products that elevate signature projects — from Kinglong architectural chandeliers and biometric door hardware to monumental plated sculptures, artisan artefacts, and lifelike vertical greenery.",
    image: "/images/cat-lighting.webp",
    imageAlt:
      "Cascading custom brushed brass and crystal chandelier illuminating a double-height luxury architectural lobby",
    highlights: [
      "Bespoke cascading chandeliers & linear luminaires (Kinglong Lighting)",
      "Monumental mirror-steel & golden geometric sculptures for plazas & atriums",
      "Curated articrafts, architectural hardware, biometric locks & concealed hinges",
      "Maintenance-free artificial botanicals, indoor trees & living green walls",
    ],
    originsOrTypes: [
      "Bespoke Lighting",
      "Metal Sculptures",
      "Articrafts",
      "Vertical Greenery",
      "Smart Hardware",
    ],
    notableClients: [
      "Grand Hotel Lobbies",
      "Luxury Retail Atriums",
      "Banquet Halls",
      "Flagship Campuses",
    ],
    turntableCaption: "Strategic Sourcing Atelier Trio",
    turntableDetail:
      "Cascading crystal chandelier, sculpted 24K golden geometric artwork, and precision brass hardware plinth.",
    catalogSlugs: [
      "amuse-lighting-portfolio",
      "amuse-sculptures",
      "amuse-articrafts",
      "amuse-artificial-plants",
      "sourcing-excellence-china",
    ],
  },
  {
    id: "furniture",
    index: "08",
    shortTitle: "Outdoors & Indoor Furnitures",
    title: "Outdoors & Indoor Furnitures",
    subtitle: "Bespoke living, executive office, resort poolside & urban collections",
    description:
      "Curated turnkey furniture collections crafted for contemporary residences, executive offices, five-star resorts, and architectural public realms — spanning sculptural indoor lounges, ergonomic corporate suites, modern poolside loungers, and durable street furnishings.",
    image: "/images/cat-furniture-living.webp",
    imageAlt:
      "Sunlit luxury villa pavilion connecting a contemporary bouclé indoor lounge seamlessly to modern poolside outdoor loungers",
    highlights: [
      "Indoor Living: sculptural bouclé sofas, marble tables & bespoke armchairs",
      "Executive Office: boardroom tables, ergonomic seating & acoustic lounge pods",
      "Modern Poolside & Resort: weather-resistant sun loungers & shaded dining sets",
      "Urban & Street Furniture: architectural benches, planters & plaza installations",
    ],
    originsOrTypes: [
      "Indoor Living",
      "Office Suites",
      "Modern Poolside",
      "Street & Plaza",
      "Hospitality Lounges",
    ],
    notableClients: [
      "Luxury Residences",
      "Corporate Headquarters",
      "Resorts & Clubs",
      "Public Plazas",
    ],
    turntableCaption: "Indoor & Poolside Architectural Pavilion",
    turntableDetail:
      "Curved sculptural lounge sofa, honed Calacatta marble coffee table, brass floor lamp, and modern poolside lounger.",
    catalogSlugs: [
      "amuse-indoor-furniture",
      "amuse-office-furniture",
      "amuse-street-furniture",
    ],
  },
  {
    id: "advertisement",
    index: "09",
    shortTitle: "Advertisement Services",
    title: "360° Advertisement & Outdoor Media Services",
    subtitle: "OOH billboards, DOOH LED displays, print, radio, retail & live events",
    description:
      "Delivered in collaboration with Papersip Company — a full-service one-stop advertising and brand-activation engine executing high-impact Out-of-Home (OOH) billboards, curved Digital LED displays, print and radio releases, retail wall murals, road shows, and experiential exhibitions.",
    image: "/images/cat-advertisement.webp",
    imageAlt:
      "Monumental curved golden architectural DOOH LED display and backlit plaza lightbox totem at twilight",
    highlights: [
      "Out-of-Home (OOH): billboards, unipoles, gantries, building wraps & tri-vision",
      "Digital OOH (DOOH): high-brightness curved architectural LED displays & glow boxes",
      "Multi-Channel Media: newspaper print releases, radio campaigns & digital ads",
      "Experiential & Retail: retail branding, wall art/murals, live events & road shows",
    ],
    originsOrTypes: [
      "OOH Billboards",
      "DOOH LED Displays",
      "Print & Radio",
      "Retail Branding",
      "Events & Exhibitions",
    ],
    notableClients: [
      "Real Estate Launches",
      "Metropolitan Malls",
      "National Retail Brands",
      "Corporate Exhibitions",
    ],
    turntableCaption: "Architectural DOOH & Unipole Showcase",
    turntableDetail:
      "Curved illuminated 24K golden LED media screen, cantilevered highway unipole, and backlit retail lightbox.",
    catalogSlugs: ["papersip-credentials", "papersip-signage-portfolio"],
  },
];

export interface C2SPhoto {
  src: string;
  caption: string;
}

export interface C2SStep {
  step: string;
  title: string;
  subtitle: string;
  summary: string;
  metric: string;
  detail: string;
  gallery: C2SPhoto[];
}

export const MARBLE_C2S_STEPS: C2SStep[] = [
  {
    step: "01",
    title: "Block Selection",
    subtitle: "Proactive size verification",
    summary:
      "Botticino and exotic marble blocks are selected within the recommended dimensional range alongside client engineering teams to maximize yield and minimize wastage before a single cut is made.",
    metric: "Min. Wastage",
    detail: "Matched vein continuity across adjacent project zones & lobby grids.",
    gallery: [
      { src: "/images/c2s/stage-01-primary.webp", caption: "Curated Botticino quarry blocks verified for dimensional yield" },
      { src: "/images/c2s/stage-01-secondary.webp", caption: "Raw quarry blocks staged in recommended project sizes" },
      { src: "/images/c2s/stage-01-3.webp", caption: "On-site stone engineer inspecting & chalk-measuring raw blocks" },
      { src: "/images/c2s/stage-01-4.webp", caption: "Batch-numbered Botticino quarry block verified for vein match" },
    ],
  },
  {
    step: "02",
    title: "Block Vacuuming",
    subtitle: "Up to 5 blocks at once",
    summary:
      "Raw quarry blocks undergo industrial multi-block vacuum treatment — up to five simultaneously — drawing structural consolidation resin deep into microscopic natural fissures.",
    metric: "5 Blocks / Batch",
    detail: "Reinforces delicate exotic & Botticino stones prior to precision sawing.",
    gallery: [
      { src: "/images/c2s/stage-02-primary.webp", caption: "Multi-block vacuum sealing & resin consolidation bay" },
      { src: "/images/c2s/stage-02-secondary.webp", caption: "Actual 5-block vacuum treatment in progress at plant" },
      { src: "/images/c2s/stage-02-4.webp", caption: "Industrial vacuum pump manifold & resin infusion lines on blocks" },
      { src: "/images/c2s/stage-02-3.webp", caption: "Crane-rigged blocks prepared for high-pressure resin sealing" },
    ],
  },
  {
    step: "03",
    title: "Slab Gang-Sawing",
    subtitle: "Uniform calibrated thickness",
    summary:
      "Consolidated blocks move into heavy-duty gang-saw frames for precision slab processing, producing flat, structurally consistent architectural slabs ready for curing.",
    metric: "Calibrated Cut",
    detail: "Processed at our Chittorgarh facility near Rajasthan's premier quarry belt.",
    gallery: [
      { src: "/images/c2s/stage-03-primary.webp", caption: "Multi-blade diamond gang-saw slicing uniform marble slabs" },
      { src: "/images/c2s/stage-03-secondary.webp", caption: "Live industrial block slab-processing gang-saw frame" },
      { src: "/images/c2s/stage-03-3.webp", caption: "Water-cooled steel blades cutting calibrated Botticino slabs" },
      { src: "/images/c2s/stage-03-4.webp", caption: "Freshly sawn uniform Botticino slab bundle racked at plant" },
    ],
  },
  {
    step: "04",
    title: "Oven Epoxy Curing",
    subtitle: "Thermal resin stabilization",
    summary:
      "Fresh slabs receive high-clarity structural epoxy treatment inside controlled multi-tier curing ovens, sealing micro-pores for enduring mirror luster and stain resistance.",
    metric: "Oven-Cured",
    detail: "Thermal chambers guarantee uniform bonding across the full slab face.",
    gallery: [
      { src: "/images/c2s/stage-04-primary.webp", caption: "Automated vertical thermal epoxy curing chamber & rollers" },
      { src: "/images/c2s/stage-04-secondary.webp", caption: "Calibrated Botticino slabs staged for epoxy treatment" },
      { src: "/images/c2s/stage-04-3.webp", caption: "Technicians applying structural epoxy & backing mesh on conveyor" },
      { src: "/images/c2s/stage-04-4.webp", caption: "Epoxy-stabilized slab stack checked for uniform resin fill" },
    ],
  },
  {
    step: "05",
    title: "Line Pre-Polishing",
    subtitle: "Automated linear polishers",
    summary:
      "Slabs pass through multi-head automated slab liner polishing machines, achieving an even architectural sheen and revealing true crystalline depth before tiling.",
    metric: "Multi-Head Polish",
    detail: "Consistent gloss reading across large commercial and residential batches.",
    gallery: [
      { src: "/images/c2s/stage-05-primary.webp", caption: "Multi-head linear marble polishing conveyor & gloss finishing" },
      { src: "/images/c2s/stage-05-secondary.webp", caption: "Pre-polishing slabs on automated PEDRINI liner machine" },
      { src: "/images/c2s/stage-05-3.webp", caption: "Wet rotary abrasive heads refining crystalline marble sheen" },
      { src: "/images/c2s/stage-05-4.webp", caption: "Finished high-gloss marble slabs inside Chittorgarh gallery" },
    ],
  },
  {
    step: "06",
    title: "CNC Cut-to-Size",
    subtitle: "Ready-to-lay crated delivery",
    summary:
      "Advanced CNC bridge-cutting machines with internal water cooling cut every tile to your exact architectural shape and dimension — delivered crated, labeled, and ready to lay.",
    metric: "Ready-to-Lay",
    detail: "Cuts on-site installation time dramatically with cleaner joints and less noise.",
    gallery: [
      { src: "/images/c2s/stage-06-primary.webp", caption: "5-axis CNC bridge saw with internal water cooling" },
      { src: "/images/c2s/stage-06-secondary.webp", caption: "Ready-to-lay Cut-to-Size Botticino tiles crated for dispatch" },
      { src: "/images/c2s/stage-06-3.webp", caption: "Internal water-cooled diamond blade cutting exact tile dimensions" },
      { src: "/images/c2s/stage-06-4.webp", caption: "Precision CNC bridge-saw slicing calibrated tiles for pallet crating" },
    ],
  },
];

export const DOOR_SPECS_TABS = [
  {
    id: "infillings",
    label: "Core Infillings",
    title: "Engineered Interior Door Cores",
    description:
      "Every A-Muse modular door can be specified with the exact internal core architecture required for acoustic rating, thermal insulation, structural weight, and project budget.",
    image: "/images/authentic/door-infill.webp",
    imageSecondary: "/images/authentic/door-infill-honeycomb.webp",
    specs: [
      {
        name: "Solid Wooden Strip Core",
        note: "Maximum structural heft, screw-holding strength & natural acoustic dampening for grand main entrances.",
      },
      {
        name: "Tubular Particleboard",
        note: "German-style extruded acoustic channels balancing 40%+ weight reduction with rigid impact resistance.",
      },
      {
        name: "High-Density Foam / Fire Core",
        note: "Thermal barrier & enhanced sound attenuation ideal for luxury hotel guest rooms and suites.",
      },
      {
        name: "Kraft Honeycomb Core",
        note: "Lightweight, warp-resistant precision geometric lattice for effortless interior room doors.",
      },
    ],
  },
  {
    id: "frames",
    label: "Frame Construction",
    title: "Multi-Chamber Frames & Architraves",
    description:
      "Precision-extruded WPC and engineered laminated wooden jamb profiles feature integrated acoustic perimeter gasket grooves and snap-fit adjustable architraves for seamless dry installation.",
    image: "/images/authentic/door-frame-wpc.webp",
    imageSecondary: "/images/authentic/door-frame-wood.webp",
    specs: [
      {
        name: "Multi-Chamber WPC Jamb",
        note: "100% moisture-proof, termite-proof hollow-ribbed composite profile for bathrooms and coastal climates.",
      },
      {
        name: "Solid-Wood Wrapped Frame",
        note: "Finger-jointed kiln-dried hardwood core with real veneer wrap & concealed rubber acoustic drop seal.",
      },
      {
        name: "Integrated Rubber Gasket",
        note: "Perimeter compression seal eliminates door-slam vibration and blocks hallway noise and dust.",
      },
      {
        name: "Telescopic Architrave",
        note: "Adjusts cleanly to real-world wall plaster tolerances for zero visible caulk gaps.",
      },
    ],
  },
  {
    id: "packaging",
    label: "Export Crating",
    title: "Factory-Prepped Crated Logistics",
    description:
      "Each pre-assembled door set is individually wrapped, foam-buffered, and secured inside reinforced Amuse-labeled wooden export crates for damage-free ocean and road transit straight to project floors.",
    image: "/images/authentic/export-crates.webp",
    imageSecondary: "/images/authentic/factory-line.webp",
    specs: [
      {
        name: "Pre-Hung Ready Sets",
        note: "CNC-mortised lock pockets, hinge recesses & matched frames arrive grouped by unit/floor code.",
      },
      {
        name: "Moisture-Sealed Wrapping",
        note: "Protective foam sheeting and stretch-film shield high-gloss veneers during international shipping.",
      },
      {
        name: "Reinforced Wooden Crates",
        note: "Custom slatted palletized crates allow clean forklift handling and vertical tower hoisting.",
      },
      {
        name: "Batch Traceability",
        note: "Serialized Amuse Group dispatch tags track every shipment from millwork to installation.",
      },
    ],
  },
];

export const FACADE_TABS = [
  {
    id: "terracotta",
    label: "Terracotta",
    title: "Terracotta Facade Systems",
    description:
      "Earthy architectural textures and enduring, color-fast natural clay charm for contemporary commercial, institutional, and luxury residential envelopes.",
    image: "/images/cat-facade.webp",
    specs: [
      "Natural kiln-fired earth tones that never peel or fade",
      "Ventilated rainscreen cavity improves building thermal comfort",
      "Sustainable, recyclable mineral cladding material",
    ],
  },
  {
    id: "frp",
    label: "FRP Sculptural",
    title: "FRP Facade Solutions",
    description:
      "Fibre-reinforced plastic architectural panels delivering lightweight structural strength, bold fluid 3D geometry, and extraordinary creative freedom for visionary architects.",
    image: "/images/cat-frp-facade.webp",
    specs: [
      "Dramatically lighter than precast concrete — lowers structural dead load",
      "Supports compound double-curved ribs, arches & parametric screens",
      "Corrosion-resistant & weather-sealed for decades of performance",
    ],
  },
  {
    id: "quickfix",
    label: "Quick Fix System",
    title: "Quick Fix Modular Facade",
    description:
      "Engineered fast-install modular facade technology that revolutionizes large-scale construction schedules — slashing exterior cladding timelines without compromising architectural crispness.",
    image: "/images/cat-aluminium-facade.webp",
    specs: [
      "Dry-fix interlocking sub-frame speeds installation on tight deadlines",
      "Factory-prefabricated modules ensure millimeter-tight shadow gaps",
      "Simple individual panel replacement & minimal site scaffolding time",
    ],
  },
  {
    id: "aluminium",
    label: "Aluminium",
    title: "Aluminium Facade Panels",
    description:
      "Sleek, crisp, virtually maintenance-free metallic facade systems engineered for soaring high-rise towers, corporate headquarters, and flagship commercial developments.",
    image: "/images/cat-aluminium-facade.webp",
    specs: [
      "PVDF & anodized architectural finishes in bronze, champagne & silver",
      "High wind-load rigidity paired with featherweight panel density",
      "Non-combustible mineral core & solid-sheet compliance options",
    ],
  },
];

export const FLOORING_TYPES = [
  {
    id: "engineered",
    name: "Engineered Wooden",
    badge: "3-Ply Real Oak",
    summary:
      "Multiple cross-bonded layers topped with genuine white oak veneer. Superior stability against humidity and temperature swings compared to single-piece hardwood.",
    points: [
      "Real oak top layer protected with multi-coat lacquer or oil",
      "Cross-laid pine/poplar middle core prevents cupping & warping",
      "Glue-down, nail-down, or instant floating click installation",
      "Ideal for humid climates & compatible with heated subfloors",
    ],
  },
  {
    id: "solid",
    name: "Solid Hardwood",
    badge: "Heirloom Wood",
    summary:
      "Milled from a single continuous plank of responsibly harvested wood — offering timeless acoustic richness and the ability to be refinished across generations.",
    points: [
      "100% solid architectural hardwood throughout plank thickness",
      "Deep authentic cathedral grain & warm natural patina",
      "Can be sanded and re-oiled multiple times over its lifetime",
      "Signature choice for executive suites & heirloom residences",
    ],
  },
  {
    id: "laminate",
    name: "Laminated Flooring",
    badge: "High-Traffic Value",
    summary:
      "High-density fiberboard core fused with scratch-resistant wood-grain aesthetics — delivering rapid installation and effortless upkeep across residential towers.",
    points: [
      "Abrasion-resistant wear surface ideal for busy family rooms",
      "Wide palette from Grey Oak & Rustic Brown to Natural Oak",
      "Clean glueless click-lock installation with minimal downtime",
      "Maintenance-free — simple regular sweeping or vacuuming",
    ],
  },
  {
    id: "spc",
    name: "SPC Wooden",
    badge: "100% Waterproof",
    summary:
      "Stone Polymer Composite rigid-core planks blending natural wood warmth with total moisture immunity and ultra-dense dent resistance.",
    points: [
      "Waterproof rigid mineral core resists spills & damp conditions",
      "Dimensionally rock-solid across wide thermal variations",
      "Slim profile ideal for fast renovations & hospitality corridors",
      "Quiet cushioned underlayment options for acoustic comfort",
    ],
  },
];

export const FACTORIES = [
  {
    id: "china",
    label: "China Millwork",
    badge: "Homely Doors · KIWAAD",
    title: "China Wooden Manufacturing Factory",
    location: "Precision Millwork Hub, China",
    image: "/images/authentic/china-factory.webp",
    secondaryImage: "/images/authentic/factory-line.webp",
    description:
      "Our dedicated China wooden manufacturing facility specializes in high-end pre-assembled modular doors, bespoke modular cabinetry, and custom furniture components. Equipped with automated CNC machining and finishing lines, it delivers exceptional accuracy, intricate joinery, and consistent quality at tower-level scale.",
    highlights: [
      "Automated roller assembly & CNC edge-banding production lines",
      "Pre-assembled veneer, WPC, HPL, LVL & steel-wooden doors",
      "Modular European kitchens, wardrobes & custom millwork",
      "Export-grade reinforced crating with batch traceability",
    ],
  },
  {
    id: "chittorgarh",
    label: "Chittorgarh Stone",
    badge: "Rajasthan, India",
    title: "Chittorgarh Factory — Stone Excellence",
    location: "Chittorgarh, Rajasthan, India",
    image: "/images/authentic/chittorgarh-gallery.webp",
    secondaryImage: "/images/authentic/chittorgarh-exterior.webp",
    description:
      "Strategically located near Rajasthan's renowned stone quarries, our Chittorgarh facility is the heart of our marble, granite, and stone operations. It houses state-of-the-art block vacuuming, gang-sawing, oven epoxy curing, line polishing, and CNC Cut-to-Size machinery for seamless raw-block-to-tile execution.",
    highlights: [
      "Simultaneous 5-block industrial vacuum consolidation bays",
      "Automated slab epoxy oven & multi-head liner polishers",
      "Water-cooled CNC Cut-to-Size (C2S) bridge tiling machines",
      "Direct proximity to Rajasthan's premier quarry corridors",
    ],
  },
];

export interface GlobalHub {
  id: string;
  country: string;
  role: string;
  lat: number;
  lng: number;
  focus: string;
  operations: { title: string; detail: string }[];
}

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: "india",
    country: "India",
    role: "Headquarters & Stone Plant",
    lat: 28.46,
    lng: 77.29,
    focus:
      "Faridabad Head Office overseeing global architectural procurement alongside our dedicated Chittorgarh Marble & Granite CNC Cut-to-Size processing facility.",
    operations: [
      { title: "Faridabad Head Office", detail: "Strategic Leadership, Sampling Desk & Turnkey Project Delivery" },
      { title: "Chittorgarh Stone Plant", detail: "Block Vacuuming, Gang-Sawing, Oven Epoxy & CNC Cut-to-Size" },
    ],
  },
  {
    id: "china",
    country: "China",
    role: "Millwork & Manufacturing Hub",
    lat: 30.27,
    lng: 120.15,
    focus:
      "Dedicated automated wooden millwork plants and factory-direct sourcing desks for modular doors, European kitchens, wardrobes, lighting, furniture, and architectural hardware.",
    operations: [
      { title: "Automated Millwork Facility", detail: "KIWAAD Modular Doors, Kitchens & Bespoke Cabinetry Lines" },
      { title: "Strategic Sourcing & QA Desk", detail: "Pre-Shipment Factory Audits, Lighting & Export Crating" },
    ],
  },
  {
    id: "italy",
    country: "Italy",
    role: "Exotic Marble & Quarries",
    lat: 44.08,
    lng: 10.1,
    focus:
      "Direct quarry block inspection and curation across Carrara, Verona, and northern Italian stone basins for Botticino, Calacatta Gold, and rare veined marble.",
    operations: [
      { title: "Quarry Block Curation", detail: "Vein-Matched Botticino, Calacatta & Statuario Selection" },
      { title: "Pre-Export Quality Inspection", detail: "Structural Verification & Dimensional Yield Sign-Off" },
    ],
  },
  {
    id: "spain",
    country: "Spain",
    role: "Mediterranean Stone Desk",
    lat: 38.48,
    lng: -0.77,
    focus:
      "Direct procurement of Spanish marble blocks, contemporary architectural slabs, and warm Mediterranean natural stone finishes for luxury interiors.",
    operations: [
      { title: "Iberian Quarry Procurement", detail: "Crema Marfil, Dark Emperador & Signature Spanish Slabs" },
      { title: "Batch Grading & Dispatch", detail: "Shade Consistency Sorting & Container Consolidation" },
    ],
  },
  {
    id: "greece",
    country: "Greece",
    role: "White Marble Quarries",
    lat: 41.15,
    lng: 24.14,
    focus:
      "Hand-selected crystalline white and veined Greek marble sourced directly from heritage Mediterranean mountain quarries for luxury lobbies and residences.",
    operations: [
      { title: "Crystalline White Stone Sourcing", detail: "Volakas, Thassos & Heritage Greek Quarry Blocks" },
      { title: "Slab & Block Inspection", detail: "Translucency, Grain Density & Crack-Free Lot Approval" },
    ],
  },
  {
    id: "turkey",
    country: "Turkey",
    role: "Anatolian Stone & Onyx",
    lat: 38.75,
    lng: 30.54,
    focus:
      "Exclusive sourcing of Anatolian marble, honed travertine, and dramatic backlit onyx blocks and slabs tailored for hospitality and residential statements.",
    operations: [
      { title: "Onyx & Travertine Curation", detail: "Backlit Exotic Onyx, Warm Beige Marble & Travertine" },
      { title: "Port Logistics Coordination", detail: "Direct Quarry-to-Port Crating & Maritime Scheduling" },
    ],
  },
  {
    id: "oman",
    country: "Oman",
    role: "Middle East Sourcing",
    lat: 23.58,
    lng: 58.38,
    focus:
      "Direct supply of signature Omani beige marble, GCC trade coordination, and rapid maritime dispatch serving landmark developments across the region.",
    operations: [
      { title: "Omani Marble Supply", detail: "Uniform Warm Beige Marble Blocks & Large-Format Slabs" },
      { title: "GCC Logistics Desk", detail: "Regional Hospitality Fulfillment & Freight Coordination" },
    ],
  },
  {
    id: "se-asia",
    country: "Malaysia & SE Asia",
    role: "Wood & Regional Sourcing",
    lat: 14.05,
    lng: 108.27,
    focus:
      "Regional sourcing presence across Malaysia and Southeast Asia supporting sustainably harvested wooden veneers, engineered flooring, and modern outdoor collections.",
    operations: [
      { title: "Regional Wood & Flooring Desk", detail: "Engineered Planks, Veneers & Modern Outdoor Furnishings" },
      { title: "Export Inspection Hub", detail: "Moisture Verification, Finish Auditing & Container Loading" },
    ],
  },
];

export const HERO_METRICS = [
  { value: "8+", label: "Nations across our global network" },
  { value: "20+", label: "Global developers, dealers & hotel brands" },
  { value: "9", label: "Integrated architectural divisions" },
  { value: "100%", label: "End-to-end quarry-to-site curation" },
];

export const FAQS = [
  {
    q: "What makes Amuse Group's Cut-to-Size (C2S) marble model faster for large projects?",
    a: "Before cutting, we proactively verify tile sizes with your project engineering team to select optimal quarry blocks with minimal wastage. Blocks are vacuum-treated (up to 5 at a time), gang-sawn, oven-cured with epoxy, line pre-polished, and CNC-cut with internal water cooling so tiles arrive crated and ready to lay.",
  },
  {
    q: "Are A-Muse modular wooden doors supplied pre-assembled with frames?",
    a: "Yes. Our modular door systems — spanning Veneer, High-Gloss Veneer, Steel-Wooden, WPC, HPL, LVL, and Louvered styles — are delivered pre-assembled with matching multi-chamber WPC or engineered wooden frames, acoustic perimeter seals, and CNC-prepared hardware mortises for clean, rapid installation.",
  },
  {
    q: "Which countries does Amuse Group source marble and architectural materials from?",
    a: "We maintain an active global footprint and dedicated hubs across India, China, Italy, Greece, Turkey, Oman, Malaysia, and Spain — plus direct exotic marble imports from Brazil and dedicated manufacturing plants in China (millwork) and Chittorgarh, Rajasthan (stone).",
  },
  {
    q: "Which type of wooden flooring is best for humid climates?",
    a: "For authentic natural wood with superior dimensional stability, we recommend our 3-ply Engineered Wooden Flooring (real white oak top layer bonded over a cross-laid pine/poplar core). For 100% waterproof high-moisture spaces, our rigid-core SPC Wooden Flooring is ideal.",
  },
  {
    q: "Can Amuse Group handle both luxury residences and large-scale global dealer or developer contracts?",
    a: "Absolutely. Across our nine divisions — from imported marble, modular wooden doors, kitchens, wardrobes, and flooring to strategic sourced products, indoor & outdoor furnitures, architectural signage, and 360° advertisement services — we execute bespoke residences as well as multi-tower commercial and hospitality supplies.",
  },
];
