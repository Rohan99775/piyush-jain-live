"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Mic2, Phone, Play, Sparkles } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteConfig } from "@/data/siteConfig";
import { scrollToSection } from "./SmoothScrollProvider";

interface HeroSectionProps {
  ready: boolean;
  onWatchShowreel: () => void;
}

export function HeroSection({ ready, onWatchShowreel }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  // Scroll parallax zoom on background
  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      if (bgRef.current && sectionRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.03, yPercent: 0 },
          {
            scale: 1.15,
            yPercent: 9,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Kinetic masked line-by-line text reveal once preloader clears
  useEffect(() => {
    if (!ready || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65 },
        0
      )
        .fromTo(
          ".hero-line",
          { yPercent: 112, rotateX: -12, opacity: 0 },
          {
            yPercent: 0,
            rotateX: 0,
            opacity: 1,
            duration: 0.92,
            stagger: 0.13,
          },
          0.08
        )
        .fromTo(
          ".hero-sub",
          { y: 22, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.42
        )
        .fromTo(
          ".hero-cta",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
          0.55
        )
        .fromTo(
          ".hero-badge-card",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.65
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  const marqueeStrip = [
    ...siteConfig.hero.marqueeItems,
    ...siteConfig.hero.marqueeItems,
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#FFFDF8] pt-28"
    >
      {/* Sunlit Festive Celebration Background with Parallax */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={siteConfig.hero.backgroundImage}
          alt=""
          className="h-full w-full object-cover object-center opacity-22 saturate-125"
        />
        {/* Bright warm ivory & marigold sunlit wash for crisp espresso headline legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 62% at 75% 22%, rgba(251,191,36,0.22) 0%, rgba(225,29,72,0.08) 38%, rgba(255,253,248,0.88) 74%, #FFFDF8 100%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFDF8]/96 via-[#FFFDF8]/84 to-[#FFF7ED]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF8]/75 via-transparent to-[#FFFDF8]" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-8 sm:py-12 lg:py-16">
        <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-8">
            {/* Eyebrow */}
            <div className="hero-eyebrow mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#D97706]/25 bg-white/90 px-3.5 py-2 shadow-[0_6px_20px_rgba(217,119,6,0.08)] backdrop-blur-md sm:mb-6 sm:gap-2.5 sm:px-4">
              <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#EA580C] to-[#E11D48]" />
              <span className="text-[10px] font-bold tracking-[0.15em] text-[#EA580C] uppercase sm:text-xs sm:tracking-[0.22em]">
                {siteConfig.hero.eyebrow}
              </span>
            </div>

            {/* Staggered Masked Line-by-Line Headline */}
            <h1 className="font-[family-name:var(--font-syne)] text-[clamp(1.8rem,6.8vw,4.75rem)] leading-[1.04] font-extrabold tracking-[-0.03em] text-[#1C1917] sm:leading-[0.98]">
              {siteConfig.heroHeadlineLines.map((line, index) => (
                <span key={line} className="block overflow-hidden py-0.5 sm:py-1">
                  <span
                    className={`hero-line block break-words will-change-transform ${
                      index === 1 ? "text-festive-gradient" : "text-[#1C1917]"
                    }`}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            {/* Subtitle */}
            <p className="hero-sub mt-5 max-w-2xl text-[15px] leading-relaxed font-medium text-[#57534E] sm:mt-6 sm:text-lg md:text-xl">
              {siteConfig.heroSubheadline}
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => scrollToSection("#book-now")}
                className="hero-cta group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-6 py-4 text-sm font-bold text-white shadow-[0_14px_34px_rgba(234,88,12,0.32)] transition-shadow hover:shadow-[0_18px_42px_rgba(225,29,72,0.4)] sm:w-auto sm:px-7 sm:text-base cursor-pointer"
              >
                <span>Book Anchor Piyush</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={onWatchShowreel}
                className="hero-cta group inline-flex w-full items-center justify-center gap-3 rounded-full festive-card px-6 py-4 text-sm font-bold text-[#1C1917] transition-all hover:border-[#EA580C]/45 hover:bg-[#FFF7ED] sm:w-auto sm:px-7 sm:text-base cursor-pointer"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C] ring-1 ring-[#D97706]/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-[#EA580C] group-hover:text-white">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
                <span>Watch Live Clip</span>
              </motion.button>
            </div>
          </div>

          {/* Right Floating Celebratory Identity Card (Desktop) */}
          <div className="hero-badge-card hidden lg:col-span-4 lg:block">
            <div className="festive-card rounded-3xl p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.18em] text-[#EA580C] uppercase">
                  <Mic2 className="h-3.5 w-3.5 text-[#E11D48]" />
                  Wedding &amp; Festive Season
                </span>
                <span className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[10px] font-bold text-[#D97706] ring-1 ring-[#D97706]/25 uppercase">
                  Dates Open
                </span>
              </div>
              <p className="mt-3 font-[family-name:var(--font-syne)] text-xl font-extrabold leading-snug text-[#1C1917]">
                {siteConfig.brandName}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                {siteConfig.tagline}
              </p>

              <div className="mt-4 space-y-2 border-t border-[#D97706]/15 pt-4 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#1C1917]">
                  <Sparkles className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>300+ Celebrations &amp; Devotional Programs</span>
                </div>
                <a
                  href={`tel:${siteConfig.displayPhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-bold text-[#E11D48] transition-colors hover:text-[#EA580C]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{siteConfig.displayPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Infinite Marquee Ticker */}
      <div className="relative z-10 mt-6 overflow-hidden border-y border-[#D97706]/20 bg-gradient-to-r from-[#FFF7ED] via-white to-[#FFF7ED] py-4 shadow-[0_-6px_24px_rgba(217,119,6,0.05)] sm:mt-8">
        <div className="animate-marquee items-center">
          {marqueeStrip.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 px-4 sm:gap-8 sm:px-6"
            >
              <span className="font-[family-name:var(--font-syne)] text-xs font-extrabold tracking-[0.2em] text-[#1C1917] uppercase sm:text-sm">
                {item}
              </span>
              <span className="text-sm font-bold text-[#E11D48]">•</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
