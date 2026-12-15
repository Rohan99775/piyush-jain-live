"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteConfig, type OccasionPackage } from "@/data/siteConfig";

interface PackagesSectionProps {
  onSelectPackage: (pkg: OccasionPackage) => void;
}

function TiltOccasionCard({
  pkg,
  index,
  onSelect,
}: {
  pkg: OccasionPackage;
  index: number;
  onSelect: (pkg: OccasionPackage) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - py) * 7,
      rotateY: (px - 0.5) * 7,
      glowX: px * 100,
      glowY: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: "transform 0.2s ease-out",
      }}
      className="pkg-card group relative flex flex-col overflow-hidden rounded-3xl festive-card transition-all duration-300 hover:border-[#EA580C]/50 hover:shadow-[0_24px_56px_rgba(234,88,12,0.14)]"
    >
      {/* Pointer-reactive warm marigold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(340px circle at ${tilt.glowX}% ${tilt.glowY}%, rgba(251,191,36,0.16), transparent 65%)`,
        }}
      />

      {/* Top Image Header */}
      <div className="relative h-44 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pkg.image}
          alt={pkg.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/35 to-transparent" />

        <div className="absolute left-5 right-5 top-4 flex items-center justify-between">
          <span className="rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold tracking-[0.18em] text-[#EA580C] uppercase shadow-sm backdrop-blur-md">
            {pkg.tag}
          </span>
          <span className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white/45">
            0{index + 1}
          </span>
        </div>

        <div className="absolute bottom-3 left-5 right-5">
          <p className="text-[11px] font-bold tracking-wider text-[#FDE68A]">
            {pkg.idealFor}
          </p>
        </div>
      </div>

      {/* Card Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-between bg-white p-6">
        <div>
          <h3 className="font-[family-name:var(--font-syne)] text-2xl font-extrabold leading-snug text-[#1C1917]">
            {pkg.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
            {pkg.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-[#D97706]/15 pt-5">
            {pkg.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm font-medium text-[#1C1917]"
              >
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFF7ED] text-[#EA580C] ring-1 ring-[#D97706]/25">
                  <Check className="h-3 w-3 stroke-[3]" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => onSelect(pkg)}
          className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#EA580C]/30 bg-[#FFF7ED] px-5 py-3.5 text-sm font-bold text-[#EA580C] transition-all duration-300 hover:border-transparent hover:bg-gradient-to-r hover:from-[#D97706] hover:via-[#EA580C] hover:to-[#E11D48] hover:text-white hover:shadow-[0_12px_28px_rgba(234,88,12,0.3)] cursor-pointer"
        >
          <span>Check Date for This Occasion</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </div>
  );
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".pkg-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.14,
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

  return (
    <section
      id="packages"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFDF8] py-20 sm:py-28"
    >
      {/* Warm Saffron Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D97706]/35 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#EA580C] uppercase">
            <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
            <span>Celebrations &amp; Programs We Host</span>
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl lg:text-5xl">
            Crafted for Weddings, Devotional Evenings &amp; Family Joy
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Whether it&apos;s an energetic Haldi carnival, a sacred Jain or
            Hindu Bhajan Sandhya, or a heartwarming family milestone—every
            program is customized with warmth, grace, and lively participation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {siteConfig.occasions.map((pkg, idx) => (
            <TiltOccasionCard
              key={pkg.id}
              pkg={pkg}
              index={idx}
              onSelect={onSelectPackage}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
