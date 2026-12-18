import type { Metadata, Viewport } from "next";
import type React from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FAQS, SITE_INFO } from "@/lib/data";
import { asset } from "@/lib/utils";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#fdfbf7",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_INFO.url),
  title: {
    default: "Amuse Group | White & Gold Marble Edition — Luxury Marble, Modular Doors & Bespoke Interiors",
    template: "%s | Amuse Group — Marble Edition",
  },
  description:
    "Amuse Group (Amuse International) — India's trusted strategic sourcing partner for imported Italian & exotic marble, CNC Cut-to-Size stone, pre-assembled modular wooden doors, European kitchens, luxury wardrobes, engineered wooden flooring, architectural signage, chandeliers, and facade systems.",
  keywords: [
    "Amuse Group",
    "Amuse International",
    "luxury architectural materials India",
    "imported exotic marble India",
    "Italian marble supplier Delhi NCR",
    "Cut to Size marble CNC Chittorgarh",
    "Botticino marble slabs India",
    "pre-assembled modular wooden doors India",
    "A-Muse modular door system",
    "KIWAAD wooden doors",
    "WPC HPL LVL veneer doors Faridabad",
    "bespoke European kitchen cabinets India",
    "luxury walk-in wardrobes Gurgaon",
    "engineered wooden flooring India",
    "solid hardwood and SPC wooden flooring",
    "architectural wayfinding signage India",
    "custom hotel lobby chandeliers India",
    "premium architectural door hardware brass",
    "FRP terracotta aluminium facade systems India",
    "Quick Fix modular facade cladding",
    "outdoor teak resort furniture India",
    "PU cornices and mouldings India",
    "Clapa Floor Master laser screeding India",
    "luxury building materials Faridabad Gurgaon",
    "DLF Emaar Oberoi architectural supplier",
  ],
  authors: [{ name: "Amuse Group — Amuse International Pvt. Ltd." }],
  creator: "Amuse Group",
  publisher: "Amuse Group",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Amuse Group",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_INFO.url,
    siteName: "Amuse Group",
    title: "Amuse Group | Building Tomorrow's Luxury Today",
    description:
      "Strategic sourcing of rare imported marble, modular wooden doors, bespoke kitchens, wardrobes, engineered flooring, signage, lighting & facades across 8 nations.",
    images: [
      {
        url: "/images/hero-poster.webp",
        width: 1408,
        height: 768,
        alt: "Amuse Group luxury walnut and marble grand architectural interior",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Amuse Group | Luxury Marble, Modular Doors & Bespoke Interiors",
    description:
      "Trusted by DLF, Emaar, Oberoi, The Leela, Godrej & M3M. Explore our interactive 3D architectural material atelier.",
    images: ["/images/hero-poster.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

function StructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_INFO.url}/#organization`,
        name: SITE_INFO.brand,
        legalName: SITE_INFO.legalEntity,
        url: SITE_INFO.url,
        logo: `${SITE_INFO.url}/images/amuse-logo.webp`,
        email: SITE_INFO.email,
        telephone: SITE_INFO.phones[0],
        sameAs: SITE_INFO.websites,
        slogan: SITE_INFO.tagline,
        areaServed: SITE_INFO.presenceCountries,
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_INFO.url}/#faridabad-hq`,
        name: "Amuse Group — Head Office Faridabad",
        parentOrganization: { "@id": `${SITE_INFO.url}/#organization` },
        image: `${SITE_INFO.url}/images/hero-poster.webp`,
        telephone: "+91-7550171123",
        email: SITE_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "A 2617, Greenfields Colony",
          addressLocality: "Faridabad",
          addressRegion: "Haryana",
          postalCode: "121003",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.46217,
          longitude: 77.29626,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "18:30",
        },
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_INFO.url}/#gurgaon-office`,
        name: "Amuse Group — Registered Office Gurugram",
        parentOrganization: { "@id": `${SITE_INFO.url}/#organization` },
        image: `${SITE_INFO.url}/images/hero-poster.webp`,
        telephone: "+91-9999171333",
        email: SITE_INFO.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Unit No. 1, Near KIIT College, Bhadkni, Maruti Kunj",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          postalCode: "122102",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.3302,
          longitude: 77.0875,
        },
      },
      {
        "@type": "VideoObject",
        name: "Amuse Group — Building Tomorrow's Luxury Today",
        description:
          "Brand film with voiceover and original cinematic score showcasing Amuse Group's imported exotic marble, CNC Cut-to-Size stone processing, modular wooden doors, bespoke kitchens, wardrobes, engineered flooring, chandeliers, facades, and 8-nation sourcing network.",
        thumbnailUrl: `${SITE_INFO.url}/images/hero-poster.webp`,
        contentUrl: `${SITE_INFO.url}/video/amuse-intro.mp4`,
        uploadDate: "2026-12-17T00:00:00+05:30",
        duration: "PT52S",
        inLanguage: "en-IN",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const textureVars = {
    "--tex-marble-bg": `url("${asset("/textures/calacatta-gold-bg.webp")}")`,
    "--tex-white-oak": `url("${asset("/textures/calacatta-gold-bg.webp")}")`,
  } as React.CSSProperties;

  return (
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
      style={textureVars}
    >
      <head>
        <link rel="preload" as="image" href={asset("/images/hero-poster.webp")} type="image/webp" />
        <link rel="preload" as="image" href={asset("/textures/calacatta-gold-bg.webp")} type="image/webp" />
        <StructuredData />
      </head>
      <body className="antialiased selection:bg-[#d4a43e]/25 selection:text-[#16110a]">
        {children}
      </body>
    </html>
  );
}
