"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Send,
  Copy,
  Check,
} from "lucide-react";
import { DIVISIONS, FAQS, SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [officeId, setOfficeId] = useState(SITE_INFO.offices[0].id);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [selectedDivs, setSelectedDivs] = useState<string[]>(["Premium & Exotic Marble"]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeOffice =
    SITE_INFO.offices.find((o) => o.id === officeId) ?? SITE_INFO.offices[0];

  const toggleDivision = (label: string) => {
    setSelectedDivs((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const buildBriefText = () => {
    return [
      `Project Inquiry — Amuse Group`,
      `Name: ${name}`,
      company ? `Company / Firm: ${company}` : null,
      `Phone: ${phone}`,
      `Email: ${email}`,
      city ? `Project Location: ${city}` : null,
      `Categories: ${selectedDivs.join(", ") || "General Sourcing"}`,
      `Requirements:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Enter your name so our sourcing desk knows who to address.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address for your quotation response.");
      return;
    }
    if (!phone.trim()) {
      setError("Enter a phone number so our team can coordinate sample visits.");
      return;
    }
    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedDivs[0] ?? "Architectural Sourcing"} — ${company || name}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const copyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="surface-band relative border-b-0 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* FAQ ACCORDION */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow-label">Common questions</p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Before you specify
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4a433c]">
              Clear answers for architects, procurement heads, developers, and private homeowners planning with Amuse Group.
            </p>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="surface-gallery gallery-card overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#faf8f4] sm:px-6 sm:py-5"
                  >
                    <span className="font-display text-xl font-semibold leading-snug text-[#14100c] sm:text-[1.4rem]">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#14100c]/12 bg-[#f5f2ed] text-[#14100c] transition-transform duration-200",
                        isOpen && "rotate-180 border-[#7e5b24]/40 bg-[#2f1d11] text-[#fbf8f3]"
                      )}
                    >
                      <ChevronDown size={17} aria-hidden="true" />
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
                        className="border-t border-[#14100c]/8 px-5 pb-5 pt-4 text-sm leading-relaxed text-[#4a433c] sm:px-6 sm:text-[15px]"
                      >
                        {item.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hairline-rule my-10 sm:my-12" aria-hidden="true" />

        {/* CTA, PROJECT INQUIRY FORM & DUAL GOOGLE MAPS LOCATIONS */}
        <div className="max-w-3xl">
          <p className="eyebrow-label">Begin your sourcing journey</p>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#14100c]">
            Let&apos;s build something <span className="italic font-normal">timeless</span> together
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#4a433c] sm:text-base">
            Share your project brief to request stone &amp; timber samples, Cut-to-Size estimates, or a private visit to our Faridabad headquarters or Gurugram office.
          </p>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left: Project Inquiry Form */}
          <div className="surface-gallery gallery-card-elevated rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#14100c] sm:text-3xl">
              Request samples or a quote
            </h3>
            <p className="mt-1 text-xs text-[#645c53]">
              Submitting prepares a pre-filled email directly to {SITE_INFO.email} with your full brief.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Full name *
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Mehta"
                    className="gallery-input w-full rounded-xl px-4 py-3"
                  />
                </div>
                <div>
                  <label htmlFor="q-company" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Company / Architecture firm
                  </label>
                  <input
                    id="q-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Studio Mehta"
                    className="gallery-input w-full rounded-xl px-4 py-3"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-phone" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="gallery-input w-full rounded-xl px-4 py-3"
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Work email *
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="gallery-input w-full rounded-xl px-4 py-3"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="q-city" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                  Project city &amp; scale
                </label>
                <input
                  id="q-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Gurugram — 240 residential apartments / Private villa"
                  className="gallery-input w-full rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold text-[#2a221c]">
                  Divisions of interest
                </span>
                <div className="flex flex-wrap gap-2">
                  {DIVISIONS.map((d) => {
                    const active = selectedDivs.includes(d.shortTitle);
                    return (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => toggleDivision(d.shortTitle)}
                        data-active={active ? "true" : "false"}
                        className="wood-tab-3d rounded-lg px-3 py-2 text-xs font-semibold"
                      >
                        {d.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="q-msg" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                  Project brief &amp; timeline
                </label>
                <textarea
                  id="q-msg"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about estimated quantities, finishes, Cut-to-Size needs, or target delivery dates…"
                  className="gallery-input w-full resize-y rounded-xl px-4 py-3"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-700/25 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-900"
                >
                  {error}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="surface-stone flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#7e5b24]/30 px-4 py-3 text-xs text-[#261f19]"
                >
                  <span>
                    Email draft opened for <strong className="text-[#14100c]">{SITE_INFO.email}</strong>. Need to paste into webmail or WhatsApp instead?
                  </span>
                  <button
                    type="button"
                    onClick={copyBrief}
                    className="wood-btn-secondary rounded-lg px-3 py-1.5 text-xs"
                  >
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>{copied ? "Copied brief" : "Copy brief"}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button type="submit" className="wood-btn-primary rounded-xl px-6 py-3.5 text-sm">
                  <Send size={15} aria-hidden="true" />
                  <span>Open email draft &amp; send</span>
                </button>
                <button
                  type="button"
                  onClick={copyBrief}
                  className="wood-btn-secondary rounded-xl px-5 py-3.5 text-sm"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copied ? "Copied" : "Copy brief"}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right: Direct Contacts + Dual Interactive Google Maps */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="surface-gallery gallery-card-elevated grid gap-5 rounded-2xl p-6 sm:grid-cols-2 sm:rounded-3xl">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/25 bg-[#f7f2e8] text-[#7e5b24]">
                  <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                    Speak with our desk
                  </p>
                  <div className="mt-1.5 flex flex-col gap-1 text-sm font-medium text-[#14100c]">
                    {SITE_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="tabular-nums transition-colors hover:text-[#7e5b24]"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#7e5b24]/25 bg-[#f7f2e8] text-[#7e5b24]">
                  <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7e5b24]">
                    Email &amp; hours
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1.5 block text-sm font-medium text-[#14100c] transition-colors hover:text-[#7e5b24]"
                  >
                    {SITE_INFO.email}
                  </a>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#574f47]">
                    <Clock size={13} className="text-[#7e5b24]" aria-hidden="true" />
                    <span>{activeOffice.hours}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Office Switcher + Live Google Maps Embed (solid backing avoids OOPIF + backdrop-filter glitches) */}
            <div className="gallery-card-elevated flex flex-1 flex-col overflow-hidden rounded-2xl bg-white/95 p-5 sm:rounded-3xl sm:p-6">
              <div
                role="tablist"
                aria-label="Select Amuse Group office location"
                className="grid grid-cols-2 gap-2.5"
              >
                {SITE_INFO.offices.map((off) => {
                  const isSel = off.id === activeOffice.id;
                  return (
                    <button
                      key={off.id}
                      type="button"
                      role="tab"
                      aria-selected={isSel}
                      data-active={isSel ? "true" : "false"}
                      onClick={() => setOfficeId(off.id)}
                      className="wood-tab-3d flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-semibold sm:text-sm"
                    >
                      <MapPin size={15} aria-hidden="true" />
                      <span>{off.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-display text-xl font-semibold text-[#14100c]">
                    {activeOffice.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#574f47] sm:text-sm">
                    {activeOffice.address}
                  </p>
                </div>
                <a
                  href={activeOffice.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wood-btn-secondary shrink-0 rounded-xl px-4 py-2 text-xs"
                >
                  <span>Directions</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>

              {/* Embedded Google Map (no CSS filter on cross-origin iframe to avoid Chromium OOPIF offset) */}
              <div className="relative mt-4 h-[310px] w-full flex-1 min-h-[280px] overflow-hidden rounded-xl border border-[#14100c]/12 bg-[#ece8e1]">
                <iframe
                  title={`Google Maps location for ${activeOffice.label}`}
                  src={activeOffice.mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
