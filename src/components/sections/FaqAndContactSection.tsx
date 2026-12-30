"use client";

import React, { useEffect, useState } from "react";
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
  AlertCircle,
  CheckCircle2,
  Globe2,
} from "lucide-react";
import { DIVISIONS, FAQS, SITE_INFO } from "@/lib/data";
import { cn } from "@/lib/utils";

export function FaqAndContactSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const office = SITE_INFO.offices[0];

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [selectedDivs, setSelectedDivs] = useState<string[]>(["Premium & Exotic Marble"]);
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const label = (e as CustomEvent<string>).detail;
      if (label && DIVISIONS.some((d) => d.shortTitle === label)) {
        setSelectedDivs((prev) => (prev.includes(label) ? prev : [...prev, label]));
      }
    };
    window.addEventListener("amuse:prefill-inquiry", handler);
    return () => window.removeEventListener("amuse:prefill-inquiry", handler);
  }, []);

  const toggleDivision = (label: string) => {
    setSelectedDivs((prev) =>
      prev.includes(label) ? prev.filter((x) => x !== label) : [...prev, label]
    );
  };

  const buildBriefText = () => {
    return [
      `Project Inquiry — Amuse Group`,
      `Name: ${name.trim()}`,
      company.trim() ? `Company / Firm: ${company.trim()}` : null,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      city.trim() ? `Project Location: ${city.trim()}` : null,
      `Divisions of Interest: ${selectedDivs.join(", ") || "General Sourcing"}`,
      message.trim() ? `Requirements:\n${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const validate = () => {
    const errs: { name?: string; phone?: string; email?: string } = {};
    if (name.trim().length < 2) {
      errs.name = "Please enter your full name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8) {
      errs.phone = "Please enter a valid contact or WhatsApp number (at least 8 digits).";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please enter a valid work email address.";
    }
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setFormError("Please review the highlighted fields before submitting your inquiry.");
      setSubmitted(false);
      return false;
    }
    setFormError(null);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitted(true);
    const subject = encodeURIComponent(
      `Project Inquiry: ${selectedDivs[0] ?? "Architectural Sourcing"} — ${company.trim() || name.trim()}`
    );
    const body = encodeURIComponent(buildBriefText());
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
  };

  const copyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopyError(true);
      setTimeout(() => setCopyError(false), 3500);
    }
  };

  return (
    <section
      id="contact"
      className="surface-band relative border-b-0 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-10">
        {/* FAQ ACCORDION */}
        <div id="faq" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="eyebrow-label">Common questions</p>
            <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#14100c]">
              Before you specify
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4a433c]">
              Clear answers for architects, global dealers, procurement heads, developers, and private clients partnering with Amuse Group.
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
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#c59638]/28 bg-[#faf5ea] text-[#7a5310] transition-transform duration-200",
                        isOpen && "rotate-180 border-[#b88424] bg-[#deb253] text-[#171004]"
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

        {/* BOTTOM CTA ANCHOR: PROJECT INQUIRY FORM & FARIDABAD HQ GOOGLE MAP */}
        <div id="inquiry-form" className="scroll-mt-[84px] max-w-3xl">
          <p className="eyebrow-label">Begin your sourcing journey</p>
          <h2 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-medium leading-[1.04] tracking-[-0.02em] text-[#14100c]">
            Let&apos;s build something <span className="italic font-normal">timeless</span> together
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-[#4a433c] sm:text-base">
            Share your project brief to request stone &amp; wooden samples, Cut-to-Size estimates, product pricing, or a private visit to our Faridabad headquarters.
          </p>
        </div>

        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left: Project Inquiry Form */}
          <div className="surface-gallery gallery-card-elevated rounded-2xl p-6 sm:rounded-3xl sm:p-8 lg:col-span-6">
            <h3 className="font-display text-2xl font-semibold text-[#14100c] sm:text-3xl">
              Request sampling or a quote
            </h3>
            <p className="mt-1 text-xs text-[#645c53]">
              Submitting opens a pre-filled project email to{" "}
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="font-semibold text-[#946819] hover:underline"
              >
                {SITE_INFO.email}
              </a>{" "}
              or lets you copy the structured brief for WhatsApp.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Full name *
                  </label>
                  <input
                    id="q-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: undefined }));
                    }}
                    placeholder="Your full name"
                    className={cn(
                      "gallery-input w-full rounded-xl px-4 py-3",
                      fieldErrors.name && "border-red-600/60 bg-red-50/40"
                    )}
                  />
                  {fieldErrors.name && (
                    <p className="mt-1 text-[11px] font-medium text-red-700">{fieldErrors.name}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="q-company" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Company / Architecture firm
                  </label>
                  <input
                    id="q-company"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Firm, developer, or dealership name"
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
                    name="tel"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-invalid={Boolean(fieldErrors.phone)}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: undefined }));
                    }}
                    placeholder="+91 99587 97259"
                    className={cn(
                      "gallery-input w-full rounded-xl px-4 py-3",
                      fieldErrors.phone && "border-red-600/60 bg-red-50/40"
                    )}
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1 text-[11px] font-medium text-red-700">{fieldErrors.phone}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="q-email" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                    Work email *
                  </label>
                  <input
                    id="q-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder="name@company.com"
                    className={cn(
                      "gallery-input w-full rounded-xl px-4 py-3",
                      fieldErrors.email && "border-red-600/60 bg-red-50/40"
                    )}
                  />
                  {fieldErrors.email && (
                    <p className="mt-1 text-[11px] font-medium text-red-700">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="q-city" className="mb-1.5 block text-xs font-semibold text-[#2a221c]">
                  Project city &amp; scale
                </label>
                <input
                  id="q-city"
                  name="city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City, property type, or approximate area"
                  className="gallery-input w-full rounded-xl px-4 py-3"
                />
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold text-[#2a221c]">
                  Divisions of interest (all 9 divisions)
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
                        aria-pressed={active}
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
                  name="message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share quantities, preferred finishes, Cut-to-Size needs, catalog items, or target delivery timelines…"
                  className="gallery-input w-full resize-y rounded-xl px-4 py-3"
                />
              </div>

              {formError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-700/25 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
                >
                  <AlertCircle size={15} className="mt-0.5 shrink-0 text-red-700" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {copyError && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-amber-700/30 bg-amber-50 px-4 py-3 text-xs font-medium text-amber-950"
                >
                  <AlertCircle size={15} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
                  <span>Clipboard access was blocked by your browser — use &ldquo;Open email draft &amp; send&rdquo; directly.</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-700/25 bg-emerald-50/85 px-4 py-3 text-xs text-emerald-950"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <CheckCircle2 size={16} className="shrink-0 text-emerald-700" aria-hidden="true" />
                    Inquiry brief ready! Email draft opened for <strong>{SITE_INFO.email}</strong>.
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

              {copied && !submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-emerald-700/25 bg-emerald-50/85 px-4 py-2.5 text-xs font-medium text-emerald-950"
                >
                  <CheckCircle2 size={15} className="shrink-0 text-emerald-700" aria-hidden="true" />
                  <span>Your project brief has been copied to clipboard.</span>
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

          {/* Right: Direct Contacts, 3 Partner Websites & Faridabad HQ Live Google Map */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            <div className="surface-gallery gallery-card-elevated grid gap-5 rounded-2xl p-6 sm:grid-cols-2 sm:rounded-3xl">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c59638]/30 bg-[#faf5ea] text-[#946819]">
                  <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
                    Speak with our desk
                  </p>
                  <div className="mt-1.5 flex flex-col gap-1 text-sm font-medium text-[#14100c]">
                    {SITE_INFO.phones.map((ph) => (
                      <a
                        key={ph}
                        href={`tel:${ph.replace(/\s+/g, "")}`}
                        className="tabular-nums transition-colors hover:text-[#946819]"
                      >
                        {ph}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#c59638]/30 bg-[#faf5ea] text-[#946819]">
                  <Mail size={17} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
                    Email &amp; hours
                  </p>
                  <a
                    href={`mailto:${SITE_INFO.email}`}
                    className="mt-1.5 block text-sm font-medium text-[#14100c] transition-colors hover:text-[#946819]"
                  >
                    {SITE_INFO.email}
                  </a>
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-[#574f47]">
                    <Clock size={13} className="text-[#946819]" aria-hidden="true" />
                    <span>{office.hours}</span>
                  </p>
                </div>
              </div>

              {/* Group Websites Strip inside Bottom CTA */}
              <div className="border-t border-[#c59638]/18 pt-4 sm:col-span-2">
                <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#946819]">
                  <Globe2 size={13} aria-hidden="true" />
                  <span>Group Websites</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
                  {SITE_INFO.websites.map((w) => (
                    <a
                      key={w.href}
                      href={w.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#14100c] transition-colors hover:text-[#946819] hover:underline hover:underline-offset-4"
                    >
                      <span>{w.label}</span>
                      <ExternalLink size={11} className="text-[#946819]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Single Faridabad HQ Location + Live Google Maps Embed */}
            <div className="gallery-card-elevated flex flex-1 flex-col overflow-hidden rounded-2xl bg-white/95 p-5 sm:rounded-3xl sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#c59638]/30 bg-[#faf5ea] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#946819]">
                    <MapPin size={12} aria-hidden="true" />
                    {office.shortLabel}
                  </span>
                  <p className="mt-2 font-display text-2xl font-semibold text-[#14100c]">
                    {office.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#574f47] sm:text-sm">
                    {office.address}
                  </p>
                </div>
                <a
                  href={office.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wood-btn-secondary shrink-0 rounded-xl px-4 py-2 text-xs"
                >
                  <span>Directions</span>
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>

              {/* Embedded Google Map */}
              <div className="relative mt-4 h-[330px] w-full flex-1 min-h-[290px] overflow-hidden rounded-xl border border-[#c59638]/22 bg-[#ece8e1]">
                <iframe
                  title={`Google Maps location for ${office.label}`}
                  src={office.mapEmbedUrl}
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
