"use client";

import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Film,
  Instagram,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { buildWhatsAppUrl, siteConfig } from "@/data/siteConfig";
import { scrollToSection } from "./SmoothScrollProvider";

export function FooterAndMobileBar() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-kinetic",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const quickWhatsAppHref = buildWhatsAppUrl(siteConfig.whatsappDefaultMessage);

  return (
    <>
      <footer
        ref={footerRef}
        className="relative overflow-hidden border-t border-[#D97706]/20 bg-[#FFFDF8] pb-32 pt-16 md:pb-12 sm:pt-24"
      >
        {/* Warm festive bottom sunlit glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-[760px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(251,191,36,0.26) 0%, rgba(225,29,72,0.08) 45%, rgba(255,253,248,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
          {/* Kinetic Display Headline */}
          <div className="footer-kinetic flex flex-col gap-6 border-b border-[#D97706]/18 pb-12 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.26em] text-[#EA580C] uppercase">
                {siteConfig.shortLogo} • BOOKINGS OPEN
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-syne)] text-4xl font-extrabold leading-[0.98] tracking-tight text-[#1C1917] sm:text-6xl lg:text-7xl">
                LET&apos;S CELEBRATE{" "}
                <span className="text-festive-gradient">TOGETHER.</span>
              </h2>
            </div>

            {/* Primary Social & Direct WhatsApp Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full festive-card px-5 py-3 text-sm font-bold text-[#1C1917] transition-all hover:border-[#E11D48]/50 hover:bg-[#FFF7ED] hover:text-[#E11D48]"
              >
                <Instagram className="h-4 w-4 text-[#E11D48]" />
                <span>{siteConfig.socials.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={siteConfig.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full festive-card px-5 py-3 text-sm font-bold text-[#1C1917] transition-all hover:border-[#EA580C]/50 hover:bg-[#FFF7ED] hover:text-[#EA580C]"
              >
                <Youtube className="h-4 w-4 text-[#E11D48]" />
                <span>{siteConfig.socials.youtubeHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href={quickWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-5 py-3 text-sm font-bold text-white shadow-[0_10px_26px_rgba(234,88,12,0.3)] transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Middle Info Row */}
          <div className="footer-kinetic grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <p className="font-[family-name:var(--font-syne)] text-lg font-extrabold tracking-wide text-[#1C1917]">
                {siteConfig.brandName}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#57534E]">
                {siteConfig.tagline}. High-energy Wedding, Haldi &amp; Birthday
                Anchoring alongside soulful Jain &amp; Hindu Samaj Devotional
                Programs.
              </p>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#EA580C] uppercase">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-sm font-medium text-[#57534E]">
                {siteConfig.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="transition-colors hover:text-[#EA580C]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-[#EA580C] uppercase">
                Direct Bookings
              </p>
              <ul className="mt-3 space-y-2.5 text-sm font-semibold text-[#1C1917]">
                <li>
                  <a
                    href={`tel:${siteConfig.displayPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#EA580C]"
                  >
                    <Phone className="h-4 w-4 text-[#EA580C]" />
                    <span>{siteConfig.displayPhone}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={quickWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#E11D48]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#E11D48]" />
                    <span>WhatsApp Inquiry</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright Bottom Strip */}
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#D97706]/15 pt-6 text-xs font-medium text-[#57534E] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {siteConfig.brandName}. All rights
              reserved.
            </p>
            <p>Weddings • Haldi Carnivals • Jain &amp; Hindu Devotional Programs</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile-Only Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 px-3 pb-3 pt-2 md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-[0.82fr_1.18fr] gap-2 rounded-2xl festive-glass-strong p-2 shadow-[0_14px_40px_rgba(28,25,23,0.16)]">
          <button
            type="button"
            onClick={() => scrollToSection("#reels")}
            className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D97706]/25 bg-[#FFF7ED] px-2 py-3 text-[11px] font-bold text-[#1C1917] transition-colors active:scale-95 min-[390px]:gap-2 min-[390px]:text-xs cursor-pointer"
          >
            <Film className="h-3.5 w-3.5 shrink-0 text-[#EA580C] min-[390px]:h-4 min-[390px]:w-4" />
            <span>Watch Reels</span>
          </button>

          <a
            href={quickWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-2 py-3 text-[11px] font-extrabold text-white shadow-[0_8px_22px_rgba(234,88,12,0.35)] active:scale-95 min-[390px]:gap-2 min-[390px]:text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 min-[390px]:h-4 min-[390px]:w-4" />
            <span>Check Date on WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
