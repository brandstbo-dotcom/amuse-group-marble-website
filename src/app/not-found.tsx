import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Phone } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description:
    "The page you requested could not be found on Amuse Group. Return to our architectural collections, 3D material studio, and product catalogs.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <div aria-hidden="true" className="calacatta-marble-canvas" />

      <main className="relative flex min-h-[100svh] items-center justify-center px-4 py-12 sm:px-6">
        <div className="surface-gallery gallery-card-elevated w-full max-w-xl rounded-3xl p-8 text-center sm:p-12">
          <Link href="/" className="inline-block">
            <img
              src={asset("/images/amuse-logo.webp")}
              alt="Amuse Group official logo"
              width={116}
              height={80}
              className="mx-auto h-16 w-auto object-contain"
            />
          </Link>

          <p className="mt-6 font-display text-7xl font-semibold leading-none tracking-[-0.03em] text-[#b88424] sm:text-8xl">
            404
          </p>
          <h1 className="mt-3 font-display text-3xl font-medium text-[#14100c] sm:text-4xl">
            This architectural gallery room has moved
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#4a433c]">
            The link you followed may be outdated or mistyped. Explore our nine architectural divisions, interactive 3D material studio, and downloadable PDF catalogs from the homepage.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/" className="wood-btn-primary rounded-xl px-6 py-3 text-sm">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Return to homepage</span>
            </Link>
            <Link href="/#catalogs" className="wood-btn-secondary rounded-xl px-5 py-3 text-sm">
              <BookOpen size={15} aria-hidden="true" />
              <span>Browse catalogs</span>
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 border-t border-[#c59638]/20 pt-5 text-xs text-[#645c53]">
            {SITE_INFO.phones.map((ph) => (
              <a
                key={ph}
                href={`tel:${ph.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 font-medium text-[#14100c] hover:text-[#946819]"
              >
                <Phone size={12} className="text-[#946819]" aria-hidden="true" />
                <span>{ph}</span>
              </a>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
