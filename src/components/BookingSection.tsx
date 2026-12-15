"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Mic2,
  Phone,
  Send,
  Sparkles,
  User,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";

interface BookingPreset {
  eventType?: string;
  serviceNeeded?: string;
  nonce?: number;
}

interface BookingSectionProps {
  preset?: BookingPreset | null;
}

export function BookingSection({ preset }: BookingSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [clientName, setClientName] = useState("");
  const [eventType, setEventType] = useState(
    siteConfig.bookingOptions.eventTypes[0]
  );
  const [eventDate, setEventDate] = useState("");
  const [cityVenue, setCityVenue] = useState("");
  const [serviceNeeded, setServiceNeeded] = useState(
    siteConfig.bookingOptions.services[0]
  );
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!preset) return;
    if (preset.eventType) setEventType(preset.eventType);
    if (preset.serviceNeeded) setServiceNeeded(preset.serviceNeeded);
  }, [preset]);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".booking-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const formattedMessage = useMemo(() => {
    const readableDate = eventDate
      ? new Date(`${eventDate}T00:00:00`).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Flexible / TBD";

    return [
      `Namaste Piyush ji! 🙏 I'd like to check your availability & booking details for an upcoming event:`,
      ``,
      `• Name: ${clientName.trim() || "[Your Name]"}`,
      `• Event Type: ${eventType}`,
      `• Event Date: ${readableDate}`,
      `• City / Venue: ${cityVenue.trim() || "[City / Venue]"}`,
      `• Service Needed: ${serviceNeeded}`,
      ``,
      `Please share your availability and details. Looking forward to celebrating together!`,
    ].join("\n");
  }, [clientName, eventType, eventDate, cityVenue, serviceNeeded]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setErrorMessage("Please enter your name so Piyush knows who to address.");
      return;
    }
    if (!cityVenue.trim()) {
      setErrorMessage("Please enter your event city or venue.");
      return;
    }

    setErrorMessage("");
    setSubmitted(true);
    const url = buildWhatsAppUrl(formattedMessage);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  return (
    <section
      id="book-now"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF7ED] py-20 sm:py-28 scroll-mt-20"
    >
      {/* Soft marigold & rose celebratory backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(225,29,72,0.08) 45%, rgba(255,247,237,0) 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="booking-reveal mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#EA580C] uppercase">
            <MessageCircle className="h-4 w-4 text-[#E11D48]" />
            <span>Instant WhatsApp Availability &amp; Quote Builder</span>
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl lg:text-5xl">
            Check Date &amp; Book in 30 Seconds
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Auspicious wedding dates, Haldi weekends, and Paryushan / festival
            evenings fill up quickly. Enter your celebration details below to
            send a pre-formatted WhatsApp inquiry directly to{" "}
            <strong className="font-bold text-[#1C1917]">
              {siteConfig.displayPhone}
            </strong>
            .
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Interactive Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="booking-reveal festive-card min-w-0 rounded-3xl p-5 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {/* Client Name */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-name"
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#57534E] uppercase"
                >
                  <User className="h-3.5 w-3.5 text-[#EA580C]" />
                  Client Name *
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Rajesh Jain"
                  className="w-full rounded-2xl border border-[#D97706]/25 bg-[#FFFDF8] px-4 py-3.5 text-base font-medium text-[#1C1917] placeholder:text-[#57534E]/55 transition-colors focus:border-[#EA580C] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>

              {/* Event Type */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-event-type"
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#57534E] uppercase"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  Event Type
                </label>
                <select
                  id="booking-event-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full rounded-2xl border border-[#D97706]/25 bg-[#FFFDF8] px-4 py-3.5 text-base font-medium text-[#1C1917] transition-colors focus:border-[#EA580C] focus:bg-white focus:outline-none sm:text-sm"
                >
                  {siteConfig.bookingOptions.eventTypes.map((type) => (
                    <option
                      key={type}
                      value={type}
                      className="bg-white text-[#1C1917]"
                    >
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Event Date */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-date"
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#57534E] uppercase"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#EA580C]" />
                  Event Date
                </label>
                <input
                  id="booking-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full rounded-2xl border border-[#D97706]/25 bg-[#FFFDF8] px-4 py-3.5 text-base font-medium text-[#1C1917] transition-colors focus:border-[#EA580C] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>

              {/* City / Venue */}
              <div className="sm:col-span-1">
                <label
                  htmlFor="booking-city"
                  className="mb-2 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#57534E] uppercase"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                  City / Venue *
                </label>
                <input
                  id="booking-city"
                  type="text"
                  value={cityVenue}
                  onChange={(e) => setCityVenue(e.target.value)}
                  placeholder="e.g., Indore / Bhopal / Jaipur"
                  className="w-full rounded-2xl border border-[#D97706]/25 bg-[#FFFDF8] px-4 py-3.5 text-base font-medium text-[#1C1917] placeholder:text-[#57534E]/55 transition-colors focus:border-[#EA580C] focus:bg-white focus:outline-none sm:text-sm"
                />
              </div>
            </div>

            {/* Service Needed */}
            <div className="mt-6">
              <span className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#57534E] uppercase">
                <Mic2 className="h-3.5 w-3.5 text-[#EA580C]" />
                Service Needed
              </span>
              <div className="grid gap-3 sm:grid-cols-3">
                {siteConfig.bookingOptions.services.map((service) => {
                  const selected = serviceNeeded === service;
                  return (
                    <button
                      key={service}
                      type="button"
                      onClick={() => setServiceNeeded(service)}
                      className={`rounded-2xl border px-3.5 py-3.5 text-left text-xs font-bold transition-all sm:text-[13px] cursor-pointer ${
                        selected
                          ? "border-[#EA580C] bg-[#FFF7ED] text-[#1C1917] shadow-[0_8px_22px_rgba(234,88,12,0.14)] ring-1 ring-[#EA580C]/30"
                          : "border-[#D97706]/20 bg-[#FFFDF8] text-[#57534E] hover:border-[#EA580C]/45 hover:text-[#1C1917]"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span>{service}</span>
                        {selected && (
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#EA580C] to-[#E11D48] text-white">
                            <Check className="h-2.5 w-2.5 stroke-[3]" />
                          </span>
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {errorMessage && (
              <p className="mt-4 rounded-xl border border-[#E11D48]/30 bg-[#FFF1F2] px-4 py-2.5 text-xs font-semibold text-[#BE123C]">
                {errorMessage}
              </p>
            )}

            {submitted && !errorMessage && (
              <p className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
                Opening WhatsApp with your formatted inquiry! If a popup was
                blocked, tap the direct link in the preview panel.
              </p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01, y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-6 py-4 text-sm font-extrabold tracking-wide text-white shadow-[0_14px_34px_rgba(234,88,12,0.32)] transition-shadow hover:shadow-[0_18px_42px_rgba(225,29,72,0.4)] sm:text-base cursor-pointer"
            >
              <Send className="h-4 w-4" />
              <span>Send Instant Inquiry on WhatsApp</span>
            </motion.button>
          </form>

          {/* Live WhatsApp Message Preview Card */}
          <div className="booking-reveal flex min-w-0 flex-col justify-between rounded-3xl festive-card p-5 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-[#D97706]/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#D97706] via-[#EA580C] to-[#E11D48] font-[family-name:var(--font-syne)] text-sm font-extrabold text-white shadow-sm">
                    PJ
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-syne)] text-sm font-extrabold text-[#1C1917]">
                      {siteConfig.brandName}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      Direct WhatsApp Booking Desk
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D97706]/25 bg-[#FFF7ED] px-3 py-1.5 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#EA580C]" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <p className="mt-4 text-[11px] font-bold tracking-[0.18em] text-[#EA580C] uppercase">
                Live WhatsApp Message Preview
              </p>

              <div className="mt-3 rounded-2xl border border-emerald-600/20 bg-[#F0FDF4] p-4 font-sans text-xs leading-relaxed whitespace-pre-line text-[#1C1917] sm:text-[13px]">
                {formattedMessage}
              </div>
            </div>

            <div className="mt-6 border-t border-[#D97706]/15 pt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#57534E]">
                <a
                  href={`tel:${siteConfig.displayPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 font-bold text-[#1C1917] hover:text-[#EA580C]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>{siteConfig.displayPhone}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(formattedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#E11D48] hover:text-[#EA580C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Open WhatsApp →</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
