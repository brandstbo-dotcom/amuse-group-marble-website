import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";
import { SITE_INFO } from "@/lib/data";
import { asset } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Amuse Group (Amuse International Pvt. Ltd.) covering project inquiry data, communications, catalog downloads, and embedded third-party services.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  const year = new Date().getFullYear();
  const hq = SITE_INFO.offices[0];

  return (
    <>
      <div aria-hidden="true" className="calacatta-marble-canvas" />

      <header className="sticky top-0 z-40 border-b border-[#c59638]/25 bg-white/94 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1100px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="group flex items-center gap-3">
            <img
              src={asset("/images/amuse-emblem.webp")}
              alt="Amuse Group official emblem"
              width={48}
              height={30}
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-xl font-semibold text-[#14100c]">
                Amuse Group
              </span>
              <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#946819]">
                Amuse International
              </span>
            </span>
          </Link>

          <Link
            href="/"
            className="wood-btn-secondary rounded-xl px-4 py-2 text-xs sm:text-sm"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to website</span>
          </Link>
        </div>
      </header>

      <main className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8">
          <article className="surface-gallery gallery-card-elevated rounded-2xl p-6 sm:rounded-3xl sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c59638]/30 bg-[#faf5ea] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
              <ShieldCheck size={14} aria-hidden="true" />
              <span>Legal &amp; Data Protection</span>
            </div>

            <h1 className="mt-4 font-display text-[clamp(2.2rem,4.4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs font-medium text-[#645c53]">
              Effective Date: December 30, 2026 · {SITE_INFO.legalEntity}
            </p>

            <div className="hairline-rule my-7" aria-hidden="true" />

            <div className="space-y-6 text-sm leading-relaxed text-[#3f3933] sm:text-[15px]">
              <section>
                <h2 className="font-display text-2xl font-semibold text-[#14100c]">
                  1. Overview &amp; Commitment
                </h2>
                <p className="mt-2">
                  {SITE_INFO.brand} ({SITE_INFO.legalEntity}) respects your privacy. This website is designed as an architectural showcase and digital catalog library without invasive tracking cookies or third-party advertising pixels.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[#14100c]">
                  2. Information You Voluntarily Share
                </h2>
                <p className="mt-2">
                  When you complete the project inquiry form on our website, your details (name, company, phone number, email address, project location, selected divisions, and brief) are formatted directly on your device into a draft email addressed to{" "}
                  <a href={`mailto:${SITE_INFO.email}`} className="font-medium text-[#946819] hover:underline">
                    {SITE_INFO.email}
                  </a>{" "}
                  or copied to your clipboard at your request. We do not silently store form entries in hidden third-party marketing databases.
                </p>
                <p className="mt-2">
                  Information you subsequently email or share with our sourcing desk is used strictly to prepare quotations, coordinate marble and wooden material sampling, share product catalogs, and fulfill project deliveries.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[#14100c]">
                  3. Third-Party Services &amp; External Links
                </h2>
                <p className="mt-2">
                  Our contact section embeds an interactive Google Map showing our Faridabad Head Office, and our footer links to our group websites (woodmarksurfaces.com, kiwaad.com, and papersipcompany.com). Interacting with Google Maps or external sites is governed by those providers&apos; respective privacy policies.
                </p>
              </section>

              <section>
                <h2 className="font-display text-2xl font-semibold text-[#14100c]">
                  4. Data Retention &amp; Your Rights
                </h2>
                <p className="mt-2">
                  We retain business correspondence only as long as required to service active quotations, sample dispatches, and contractual obligations. You may request access to, correction of, or deletion of your contact records at any time by emailing our desk.
                </p>
              </section>

              <section className="surface-stone rounded-2xl border border-[#c59638]/22 p-5 sm:p-6">
                <h2 className="font-display text-2xl font-semibold text-[#14100c]">
                  5. Contact Our Privacy Desk
                </h2>
                <div className="mt-3 space-y-2 text-xs sm:text-sm">
                  <p className="flex items-start gap-2">
                    <MapPin size={15} className="mt-0.5 shrink-0 text-[#946819]" aria-hidden="true" />
                    <span>
                      <strong>{hq.label}:</strong> {hq.address}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail size={15} className="shrink-0 text-[#946819]" aria-hidden="true" />
                    <a href={`mailto:${SITE_INFO.email}`} className="font-medium text-[#14100c] hover:text-[#946819] hover:underline">
                      {SITE_INFO.email}
                    </a>
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    {SITE_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 font-medium text-[#14100c] hover:text-[#946819]"
                      >
                        <Phone size={14} className="text-[#946819]" aria-hidden="true" />
                        <span>{ph}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#c59638]/20 pt-6 text-xs text-[#645c53]">
              <p>© {year} {SITE_INFO.brand} ({SITE_INFO.legalEntity}). All rights reserved.</p>
              <Link href="/" className="wood-btn-primary rounded-xl px-5 py-2.5 text-xs">
                Return to Amuse Group
              </Link>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}
