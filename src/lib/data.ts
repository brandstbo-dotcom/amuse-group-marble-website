export type DivisionId =
  | "marble"
  | "doors"
  | "signage"
  | "kitchens"
  | "wardrobes"
  | "flooring"
  | "hardware-lighting"
  | "facades-outdoors";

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
}

export const SITE_INFO = {
  brand: "Amuse Group",
  legalEntity: "Amuse International Pvt. Ltd.",
  tagline: "Building Tomorrow's Luxury Today",
  subTagline: "Strategic Sourcing Journey",
  email: "info@amusegroup.in",
  phones: ["+91 7550171123", "+91 9999171333", "+91 9999014334"],
  websites: ["https://www.woodmarksurfaces.in", "https://www.kiwaad.com"],
  url: "https://www.woodmarksurfaces.in",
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
      phone: "+91 7550171123",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      lat: 28.46217,
      lng: 77.29626,
      mapEmbedUrl:
        "https://www.google.com/maps?q=A+2617,+Greenfields+Colony,+Faridabad,+Haryana+121003,+India&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=A+2617,+Greenfields+Colony,+Faridabad,+Haryana+121003,+India",
    },
    {
      id: "gurgaon",
      label: "Registered Office — Gurugram",
      shortLabel: "Gurugram Office",
      address:
        "Unit No. 1, Near KIIT College, Bhadkni, Maruti Kunj, Gurgaon – 122102, India",
      city: "Gurugram, Delhi NCR",
      pin: "122102",
      phone: "+91 9999171333",
      hours: "Mon – Sat, 9:30 AM – 6:30 PM IST",
      lat: 28.3302,
      lng: 77.0875,
      mapEmbedUrl:
        "https://www.google.com/maps?q=KIIT+College,+Maruti+Kunj,+Bhondsi,+Gurgaon+122102,+India&output=embed",
      directionsUrl:
        "https://www.google.com/maps/search/?api=1&query=KIIT+College,+Maruti+Kunj,+Bhondsi,+Gurgaon+122102,+India",
    },
  ],
};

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
      "Amuse Group private marble gallery displaying Calacatta Gold, Rosso Levanto, and emerald marble slabs on dark walnut racks",
    highlights: [
      "Direct quarry sourcing — Botticino, Calacatta, onyx & rare veined slabs",
      "Vacuum-treated blocks (up to 5 simultaneously) before gang-sawing",
      "Oven-cured epoxy resin & automated line pre-polishing",
      "Proactive Cut-to-Size (C2S) CNC cutting for zero site wastage",
    ],
    originsOrTypes: ["India", "Italy", "Greece", "Spain", "Brazil", "Turkey"],
    notableClients: [
      "DLF",
      "Emaar",
      "Elan",
      "Amrita",
      "IREO",
      "Godrej",
      "Krisumi",
      "Kalpataru",
      "Trident",
      "32nd Milestone",
      "Oberoi",
      "Whiteland",
    ],
    turntableCaption: "Sculptural Marble Slab Trio",
    turntableDetail:
      "Calacatta Gold, Nero Marquina & Rosso Levanto slabs racked on smoked walnut with brass inlays.",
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
      "Engineered solid timber, tubular particleboard, acoustic foam & honeycomb cores",
      "Dedicated KIWAAD / millworks export facility with crated protection",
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
      "DLF",
      "Emaar",
      "Elan",
      "Amrita",
      "IREO",
      "Krisumi",
      "Kalpataru",
    ],
    turntableCaption: "Fluted Walnut Pivot Entrance",
    turntableDetail:
      "Double-leaf book-matched walnut & teak door with circular solid-brass pull and recessed jamb frame.",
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
    notableClients: ["Shushma Buildtech", "Ajay Landmark Group", "Krisumi"],
    turntableCaption: "Monolithic Kitchen Island",
    turntableDetail:
      "Fluted smoked-walnut base topped with honed Calacatta waterfall stone and warm recessed cove lighting.",
  },
  {
    id: "wardrobes",
    index: "04",
    shortTitle: "Luxury Wardrobes",
    title: "Custom Luxury Wardrobes & Dressing Rooms",
    subtitle: "Tailored millwork for every refined lifestyle",
    description:
      "Architectural hinged, sliding, bi-fold, and walk-in wardrobe systems pairing tactile timber veneers and bronze-tinted glass shutters with precision-engineered hardware, glowing vertical LED channels, and bespoke interior organizers.",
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
      "Open-bay walnut wardrobe with vertical warm amber LED rails, hanging rod, and floating drawer plinth.",
  },
  {
    id: "flooring",
    index: "05",
    shortTitle: "Wooden Flooring",
    title: "Engineered, Solid, Laminate & SPC Flooring",
    subtitle: "Warm tones, wide planks & responsibly harvested timber",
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
      "DLF – Club 4",
      "IREO – The Corridor",
      "Elan – The Presidential",
      "Shushma Buildtech",
      "Ajay Landmark Group",
    ],
    turntableCaption: "Exploded 3-Ply Engineered Plank",
    turntableDetail:
      "Interactive exploded cross-section: White Oak top veneer, cross-laid pine/poplar core, and transverse backing ply.",
  },
  {
    id: "signage",
    index: "06",
    shortTitle: "Architectural Signage",
    title: "Custom Architectural & Wayfinding Signage",
    subtitle: "Guiding visitors through iconic malls, hotels & campuses",
    description:
      "Bespoke wayfinding totems, illuminated sky-signage, monolith pylons, and architectural branding installations merging crisp spatial legibility with enduring stone, brushed metal, warm timber, and weather-sealed LED engineering.",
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
      "DLF",
      "Emaar",
      "Elan",
      "Amrita",
      "IREO",
      "Godrej",
      "Krisumi",
      "Trident",
      "32nd Milestone",
      "Oberoi",
      "Capital Group",
      "Le Meridien",
      "Radisson Blu",
    ],
    turntableCaption: "Backlit Wayfinding Monolith",
    turntableDetail:
      "Walnut and matte-bronze architectural pylon with luminous warm halo channel and brass edge trim.",
  },
  {
    id: "hardware-lighting",
    index: "07",
    shortTitle: "Hardware & Lighting",
    title: "Premium Hardware & Sculptural Lighting",
    subtitle: "The smallest details that define unforgettable spaces",
    description:
      "Architectural door hardware that pairs heavy-duty longevity with sculptural elegance — from concealed brass hinges and knurled levers to biometric smart locks — alongside bespoke chandeliers and crystal-and-metal lighting installations for grand lobbies and banquet halls.",
    image: "/images/cat-lighting.webp",
    imageAlt:
      "Cascading custom brushed brass and crystal chandelier illuminating a double-height walnut luxury lobby",
    highlights: [
      "Smart digital & biometric mortise locks, solid brass levers & knobs",
      "3D concealed heavy-duty hinges, flush bolts & magnetic door stops",
      "Custom double-height cascading crystal & warm metal chandeliers",
      "Tailored lobby, banquet hall & flagship retail statement fixtures",
    ],
    originsOrTypes: [
      "Smart Locks",
      "Brass Levers",
      "Concealed Hinges",
      "Bespoke Chandeliers",
      "Lobby Pendants",
    ],
    notableClients: [
      "Grand Hotel Lobbies",
      "Banquet Halls",
      "Luxury Residences",
      "Upscale Retail",
    ],
    turntableCaption: "Cascading Brass Chandelier & Lock",
    turntableDetail:
      "Multi-tier illuminated glass-and-brass chandelier suspended above a precision machined solid-brass plinth.",
  },
  {
    id: "facades-outdoors",
    index: "08",
    shortTitle: "Facades, Outdoors & Cornices",
    title: "Facades, Outdoor Living & PU Mouldings",
    subtitle: "Sculptural building envelopes, open-sky lounges & classical trims",
    description:
      "Complete exterior and finishing solutions: lightweight parametric FRP facades, fast-install Quick Fix modular cladding, earthy terracotta rainscreens, sleek aluminium high-rise panels, weather-resistant teak resort furniture, and classical polyurethane (PU) cornices and mouldings.",
    image: "/images/cat-facade.webp",
    imageAlt:
      "Contemporary architectural building exterior featuring warm terracotta and curved parametric facade panels",
    highlights: [
      "FRP, Quick Fix modular, Terracotta & Aluminium facade systems",
      "Weather-resistant teak & woven outdoor furniture for resorts & clubs",
      "Lightweight classical PU cornices, wall frames, balusters & cove trims",
      "Engineered to accelerate large-scale facade & finishing timelines",
    ],
    originsOrTypes: [
      "FRP Facades",
      "Quick Fix",
      "Terracotta",
      "Aluminium",
      "Outdoor Furniture",
      "PU Cornices",
    ],
    notableClients: [
      "High-Rise Commercial",
      "Luxury Resorts & Clubs",
      "Classical Villas",
    ],
    turntableCaption: "Parametric Facade & Crown Pavilion",
    turntableDetail:
      "Twisted architectural louver ribs rising from a teak terrace deck crowned with stepped cornice moulding.",
  },
];

export const MARBLE_C2S_STEPS = [
  {
    step: "01",
    title: "Block Selection",
    subtitle: "Proactive size verification",
    summary:
      "Botticino and exotic marble blocks are selected within the recommended dimensional range alongside client engineering teams (such as DLF) to maximize yield and minimize wastage before a single cut is made.",
    metric: "Min. Wastage",
    detail: "Matched vein continuity across adjacent project zones & lobby grids.",
    imagePrimary: "/images/c2s/stage-01-primary.webp",
    imageSecondary: "/images/c2s/stage-01-secondary.webp",
    captionPrimary: "Curated Botticino quarry blocks verified for dimensional yield",
    captionSecondary: "Raw quarry blocks staged in recommended project sizes",
  },
  {
    step: "02",
    title: "Block Vacuuming",
    subtitle: "Up to 5 blocks at once",
    summary:
      "Raw quarry blocks undergo industrial multi-block vacuum treatment — up to five simultaneously — drawing structural consolidation resin deep into microscopic natural fissures.",
    metric: "5 Blocks / Batch",
    detail: "Reinforces delicate exotic & Botticino stones prior to precision sawing.",
    imagePrimary: "/images/c2s/stage-02-primary.webp",
    imageSecondary: "/images/c2s/stage-02-secondary.webp",
    captionPrimary: "Multi-block emerald vacuum sealing & resin consolidation bay",
    captionSecondary: "Actual 5-block vacuum treatment in progress at plant",
  },
  {
    step: "03",
    title: "Slab Gang-Sawing",
    subtitle: "Uniform calibrated thickness",
    summary:
      "Consolidated blocks move into heavy-duty gang-saw frames for precision slab processing, producing flat, structurally consistent architectural slabs ready for curing.",
    metric: "Calibrated Cut",
    detail: "Processed at our Chittorgarh facility near Rajasthan's premier quarry belt.",
    imagePrimary: "/images/c2s/stage-03-primary.webp",
    imageSecondary: "/images/c2s/stage-03-secondary.webp",
    captionPrimary: "Multi-blade diamond gang-saw slicing uniform marble slabs",
    captionSecondary: "Live industrial block slab-processing frame",
  },
  {
    step: "04",
    title: "Oven Epoxy Curing",
    subtitle: "Thermal resin stabilization",
    summary:
      "Fresh slabs receive high-clarity structural epoxy treatment inside controlled multi-tier curing ovens, sealing micro-pores for enduring mirror luster and stain resistance.",
    metric: "Oven-Cured",
    detail: "Thermal chambers guarantee uniform bonding across the full slab face.",
    imagePrimary: "/images/c2s/stage-04-primary.webp",
    imageSecondary: "/images/c2s/stage-04-secondary.webp",
    captionPrimary: "Automated vertical thermal epoxy curing chamber & rollers",
    captionSecondary: "Calibrated Botticino slabs staged for epoxy treatment",
  },
  {
    step: "05",
    title: "Line Pre-Polishing",
    subtitle: "Automated linear polishers",
    summary:
      "Slabs pass through multi-head automated slab liner polishing machines, achieving an even architectural sheen and revealing true crystalline depth before tiling.",
    metric: "Multi-Head Polish",
    detail: "Consistent gloss reading across large commercial and residential batches.",
    imagePrimary: "/images/c2s/stage-05-primary.webp",
    imageSecondary: "/images/c2s/stage-05-secondary.webp",
    captionPrimary: "Multi-head linear marble polishing conveyor & gloss finishing",
    captionSecondary: "Pre-polishing slabs on automated slab liner machine",
  },
  {
    step: "06",
    title: "CNC Cut-to-Size",
    subtitle: "Ready-to-lay crated delivery",
    summary:
      "Advanced CNC bridge-cutting machines with internal water cooling cut every tile to your exact architectural shape and dimension — delivered crated, labeled, and ready to lay.",
    metric: "Ready-to-Lay",
    detail: "Cuts on-site installation time dramatically with cleaner joints and less noise.",
    imagePrimary: "/images/c2s/stage-06-primary.webp",
    imageSecondary: "/images/c2s/stage-06-secondary.webp",
    captionPrimary: "5-axis CNC bridge saw with internal water cooling",
    captionSecondary: "Ready-to-lay Cut-to-Size Botticino tiles crated for dispatch",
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
        name: "Solid Timber Strip Core",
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
      "Precision-extruded WPC and engineered laminated timber jamb profiles feature integrated acoustic perimeter gasket grooves and snap-fit adjustable architraves for seamless dry installation.",
    image: "/images/authentic/door-frame-wpc.webp",
    imageSecondary: "/images/authentic/door-frame-wood.webp",
    specs: [
      {
        name: "Multi-Chamber WPC Jamb",
        note: "100% moisture-proof, termite-proof hollow-ribbed composite profile for bathrooms and coastal climates.",
      },
      {
        name: "Solid-Timber Wrapped Frame",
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
      "Each pre-assembled door set is individually wrapped, foam-buffered, and secured inside reinforced Amuse-labeled timber export crates for damage-free ocean and road transit straight to project floors.",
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
        name: "Reinforced Timber Crates",
        note: "Custom slatted palletized crates allow clean forklift handling and vertical tower hoisting.",
      },
      {
        name: "Batch Traceability",
        note: "Serialized Amuse Group dispatch tags track every shipment from millworks to installation.",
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
      "Ideal for Indian humidity & compatible with heated subfloors",
    ],
  },
  {
    id: "solid",
    name: "Solid Hardwood",
    badge: "Heirloom Timber",
    summary:
      "Milled from a single continuous plank of responsibly harvested timber — offering timeless acoustic richness and the ability to be refinished across generations.",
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
      "High-density fiberboard core fused with scratch-resistant timber-grain aesthetics — delivering rapid installation and effortless upkeep across residential towers.",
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
    label: "China Millworks",
    badge: "Homely Doors · KIWAAD",
    title: "China Wooden Manufacturing Factory",
    location: "Precision Millworks Hub, China",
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
  {
    id: "clapa",
    label: "Clapa Floor Master",
    badge: "Laser Screeding Tech",
    title: "Clapa Floor Master — Automatic Screeding",
    location: "On-Site Floor Engineering",
    image: "/images/authentic/clapa-machine.webp",
    secondaryImage: "/images/authentic/marble-onyx-project.webp",
    description:
      "Future-ready laser-guided automatic floor screeding ensures perfectly level subfloors before precious marble slabs or engineered timber planks are laid — eliminating shrinkage cracks, cupping at corners, and costly rework.",
    highlights: [
      "Up to 100 m² per hour during continuous operation",
      "Laser-guided precision leveling across 10–20 meter spans",
      "Only 30 minutes to train a new operator into a specialist",
      "Eliminates shrinkage cracks & cupping; boosts substrate thermal efficiency",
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
  members: { name: string; title: string; photo?: string }[];
}

export const GLOBAL_HUBS: GlobalHub[] = [
  {
    id: "india",
    country: "India",
    role: "Headquarters & Stone Plant",
    lat: 28.46,
    lng: 77.29,
    focus: "Faridabad HQ, Gurugram Registered Office & Chittorgarh Marble/Granite CNC Facility.",
    members: [
      { name: "Faridabad HQ & Gurugram", title: "Strategic Leadership & Client Projects" },
      { name: "Chittorgarh Plant", title: "Marble Processing & Cut-to-Size Hub" },
    ],
  },
  {
    id: "china",
    country: "China",
    role: "Millworks & Door Factory",
    lat: 30.27,
    lng: 120.15,
    focus: "Pre-assembled modular wooden doors, bespoke kitchens, wardrobes, hardware & facade sourcing.",
    members: [
      { name: "Jessica Ni", title: "China Sourcing Director", photo: "/images/team/jessica-ni.webp" },
      { name: "Chris Wok", title: "Millworks & QA Lead", photo: "/images/team/chris-wok.webp" },
    ],
  },
  {
    id: "italy",
    country: "Italy",
    role: "Exotic Marble & Quarries",
    lat: 44.08,
    lng: 10.1,
    focus: "Direct quarry block inspection for Botticino, Calacatta, and rare Italian natural marble.",
    members: [
      { name: "Paolo Castro", title: "Italy Quarry Specialist", photo: "/images/team/paolo-castro.webp" },
      { name: "Paolo Tregambe", title: "Italian Stone Inspection", photo: "/images/team/paolo-tregambe.webp" },
    ],
  },
  {
    id: "spain",
    country: "Spain",
    role: "Mediterranean Stone Desk",
    lat: 38.48,
    lng: -0.77,
    focus: "Direct procurement of Spanish marble blocks, slabs, and architectural stone finishes.",
    members: [
      { name: "Carmen Marcosan", title: "Spain Sourcing Lead", photo: "/images/team/carmen-marcosan.webp" },
    ],
  },
  {
    id: "greece",
    country: "Greece",
    role: "White Marble Quarries",
    lat: 41.15,
    lng: 24.14,
    focus: "Hand-selected crystalline Greek marble sourced directly from heritage Mediterranean quarries.",
    members: [
      { name: "Vangalis", title: "Greece Quarry Partner", photo: "/images/team/vangalis.webp" },
    ],
  },
  {
    id: "turkey",
    country: "Turkey",
    role: "Anatolian Stone & Onyx",
    lat: 38.75,
    lng: 30.54,
    focus: "Exclusive sourcing of Turkish marble, travertine, and backlit onyx blocks & slabs.",
    members: [
      { name: "Van Murat", title: "Turkey Operations Lead", photo: "/images/team/van-murat.webp" },
    ],
  },
  {
    id: "oman",
    country: "Oman",
    role: "Middle East Sourcing",
    lat: 23.58,
    lng: 58.38,
    focus: "Omani beige marble supply, GCC logistics coordination, and regional hospitality projects.",
    members: [
      { name: "Shaikh Hussain Al Lawati", title: "Oman & GCC Partner", photo: "/images/team/shaikh-hussain.webp" },
    ],
  },
  {
    id: "se-asia",
    country: "Malaysia & SE Asia",
    role: "Timber & Regional Sourcing",
    lat: 14.05,
    lng: 108.27,
    focus: "Regional presence across Malaysia and Southeast Asia supporting timber, stone & outdoor collections.",
    members: [
      { name: "Teresa", title: "Southeast Asia Desk", photo: "/images/team/teresa.webp" },
    ],
  },
];

export const ESTEEMED_CLIENTS = [
  { name: "DLF", subtitle: "Building India" },
  { name: "EMAAR", subtitle: "India" },
  { name: "Oberoi", subtitle: "Hotels & Resorts" },
  { name: "THE LEELA", subtitle: "Palaces · Hotels · Resorts" },
  { name: "Godrej", subtitle: "Properties" },
  { name: "Signature Global", subtitle: "Real Estate" },
  { name: "GMR Group", subtitle: "Infrastructure & Airports" },
  { name: "ELAN", subtitle: "Building the Future" },
  { name: "Brookfield", subtitle: "India Real Estate Trust" },
  { name: "Hines", subtitle: "Global Real Estate" },
  { name: "BLACKSTONE", subtitle: "Institutional Partner" },
  { name: "WHITELAND", subtitle: "Global Outlook" },
  { name: "KRISUMI", subtitle: "Corporation" },
  { name: "M3M", subtitle: "Luxury Developments" },
  { name: "KALPATARU", subtitle: "Real Estate" },
  { name: "Hero Homes", subtitle: "Residential" },
  { name: "IREO", subtitle: "The Big Multiplier" },
  { name: "AMRITA", subtitle: "Hospital Faridabad" },
  { name: "Trident", subtitle: "Hotels" },
  { name: "32nd Milestone", subtitle: "Gurugram" },
  { name: "Le MERIDIEN", subtitle: "Hospitality" },
  { name: "Radisson Blu", subtitle: "Hospitality" },
];

export const HERO_METRICS = [
  { value: "8+", label: "Nations across our global network" },
  { value: "20+", label: "Landmark developers & hotel brands" },
  { value: "8", label: "Integrated architectural divisions" },
  { value: "100%", label: "End-to-end quarry-to-site curation" },
];

export const FAQS = [
  {
    q: "What makes Amuse Group's Cut-to-Size (C2S) marble model faster for large projects?",
    a: "Before cutting, we proactively verify tile sizes with your project engineering team to select optimal quarry blocks with minimal wastage. Blocks are vacuum-treated (up to 5 at a time), gang-sawn, oven-cured with epoxy, line pre-polished, and CNC-cut with internal water cooling so tiles arrive crated and ready to lay.",
  },
  {
    q: "Are A-Muse modular wooden doors supplied pre-assembled with frames?",
    a: "Yes. Our modular door systems — spanning Veneer, High-Gloss Veneer, Steel-Wooden, WPC, HPL, LVL, and Louvered styles — are delivered pre-assembled with matching multi-chamber WPC or engineered timber frames, acoustic perimeter seals, and CNC-prepared hardware mortises for clean, rapid installation.",
  },
  {
    q: "Which countries does Amuse Group source marble and architectural materials from?",
    a: "We maintain an active global footprint and on-ground teams across India, China, Italy, Greece, Turkey, Oman, Malaysia, and Spain — plus direct exotic marble imports from Brazil and dedicated manufacturing plants in China (millworks) and Chittorgarh, Rajasthan (stone).",
  },
  {
    q: "Which type of wooden flooring is best for humid Indian climates?",
    a: "For authentic natural wood with superior dimensional stability, we recommend our 3-ply Engineered Wooden Flooring (real white oak top layer bonded over a cross-laid pine/poplar core). For 100% waterproof high-moisture spaces, our rigid-core SPC Wooden Flooring is ideal.",
  },
  {
    q: "Can Amuse Group handle both luxury private residences and multi-tower developer contracts?",
    a: "Absolutely. We execute bespoke residential interiors as well as high-volume turnkey supplies for India's most prestigious developers and hospitality groups including DLF, Emaar, Oberoi, The Leela, Godrej Properties, Elan, Krisumi, M3M, IREO, and Kalpataru.",
  },
];
