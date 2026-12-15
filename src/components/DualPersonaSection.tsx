"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Mic, Music2, Radio, Sparkles } from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import { siteConfig } from "@/data/siteConfig";

export function DualPersonaSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [activePersona, setActivePersona] = useState<0 | 1>(0);

  useEffect(() => {
    const { gsap, ScrollTrigger } = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop pinned split showcase choreography
      mm.add("(min-width: 1024px)", () => {
        if (!pinStageRef.current) return;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinStageRef.current,
            start: "top 10%",
            end: "+=85%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              setActivePersona(self.progress < 0.48 ? 0 : 1);
            },
          },
        });

        // Smooth spotlight focus transition from Pillar 01 (Anchor) to Pillar 02 (Devotional & Celebration Singer)
        tl.to(
          ".persona-fader-knob",
          { xPercent: 100, ease: "none", duration: 1 },
          0
        )
          .fromTo(
            ".persona-card-0",
            { scale: 1.015, borderColor: "rgba(234, 88, 12, 0.52)" },
            {
              scale: 0.985,
              borderColor: "rgba(217, 119, 6, 0.16)",
              duration: 1,
            },
            0
          )
          .fromTo(
            ".persona-card-1",
            { scale: 0.985, borderColor: "rgba(217, 119, 6, 0.16)" },
            {
              scale: 1.015,
              borderColor: "rgba(225, 29, 72, 0.48)",
              duration: 1,
            },
            0
          );
      });

      // Mobile (max-width: 767px) & tablet (768px - 1023px): natural vertical flow, zero pinning
      mm.add("(max-width: 767px)", () => {
        gsap.set(".persona-card", { clearProps: "transform" });
        gsap.fromTo(
          ".persona-card",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.14,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pinStageRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        gsap.fromTo(
          ".persona-card",
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: pinStageRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      });

      // Animated numeric counters below
      const statNumbers = gsap.utils.toArray<HTMLElement>(".stat-counter-value");
      statNumbers.forEach((el) => {
        const targetVal = Number(el.dataset.target || "0");
        if (!targetVal) return;
        const counterObj = { val: 0 };

        ScrollTrigger.create({
          trigger: statsRef.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            gsap.to(counterObj, {
              val: targetVal,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = Math.round(counterObj.val).toString();
              },
            });
          },
        });
      });

      gsap.fromTo(
        ".stat-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFF7ED] py-20 sm:py-28"
    >
      {/* Subtle sunlit saffron wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(251,191,36,0.28) 0%, rgba(255,247,237,0) 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Pinned Split Showcase Wrapper */}
        <div ref={pinStageRef} className="pb-4">
          {/* Header + Desktop Live Mode Fader */}
          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#EA580C] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
                <span>Anchor-First Craft • Soulful Singing Add-On</span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight tracking-tight text-[#1C1917] sm:text-4xl lg:text-5xl">
                Joyful Anchoring Meets Devotional &amp; Family Melody
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                From lively Haldi games and wedding Sangeets to reverent Jain
                and Hindu Samaj Bhakti Sandhyas—one warm, commanding voice ties
                every generation together.
              </p>
            </div>

            {/* Interactive Stage Mode Switch / Scroll Fader */}
            <div className="hidden lg:flex lg:flex-col lg:items-end lg:gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.2em] text-[#D97706] uppercase">
                <Radio className="h-3.5 w-3.5 text-[#E11D48]" />
                Dual-Craft Spotlight
              </span>
              <div className="relative grid w-80 grid-cols-2 rounded-full border border-[#D97706]/25 bg-white p-1 shadow-sm">
                <div className="persona-fader-knob pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-4px)] rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] shadow-[0_6px_18px_rgba(234,88,12,0.3)]" />
                <button
                  type="button"
                  onClick={() => setActivePersona(0)}
                  className={`relative z-10 py-2 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                    activePersona === 0 ? "text-white" : "text-[#57534E]"
                  }`}
                >
                  01 · Event Anchor
                </button>
                <button
                  type="button"
                  onClick={() => setActivePersona(1)}
                  className={`relative z-10 py-2 text-xs font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                    activePersona === 1 ? "text-white" : "text-[#57534E]"
                  }`}
                >
                  02 · Devotional Singer
                </button>
              </div>
            </div>
          </div>

          {/* Dual Persona Split Cards */}
          <div className="grid gap-6 lg:grid-cols-2">
            {siteConfig.pillars.map((pillar, idx) => {
              const isHighlighted = activePersona === idx;
              const Icon = idx === 0 ? Mic : Music2;

              return (
                <article
                  key={pillar.id}
                  onMouseEnter={() => setActivePersona(idx as 0 | 1)}
                  className={`persona-card persona-card-${idx} group relative flex flex-col overflow-hidden rounded-3xl festive-card transition-shadow duration-500 ${
                    isHighlighted
                      ? "shadow-[0_24px_60px_rgba(234,88,12,0.14)]"
                      : "shadow-[0_12px_36px_rgba(28,25,23,0.06)]"
                  }`}
                >
                  {/* Visual Top Banner */}
                  <div className="relative h-56 overflow-hidden sm:h-60">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pillar.image}
                      alt={`${pillar.title} — ${siteConfig.brandName}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/40 to-transparent" />

                    {/* Pillar Badge & Number */}
                    <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2 sm:left-5 sm:right-5 sm:top-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold tracking-[0.14em] text-[#EA580C] uppercase shadow-sm backdrop-blur-md sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.18em]">
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#E11D48]" />
                        {pillar.badge}
                      </span>
                      <span className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white/45 sm:text-3xl">
                        {pillar.number}
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 sm:left-5 sm:right-5">
                      <p className="text-[10px] font-bold tracking-[0.14em] text-[#FDE68A] uppercase sm:text-[11px] sm:tracking-[0.16em]">
                        {pillar.subtitle}
                      </p>
                      <h3 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-extrabold text-white sm:text-[1.7rem]">
                        {pillar.title}
                      </h3>
                    </div>
                  </div>

                  {/* Body & Feature Checklist */}
                  <div className="flex flex-1 flex-col justify-between bg-white p-5 pt-4 sm:p-7 sm:pt-6">
                    <p className="text-sm leading-relaxed text-[#57534E]">
                      {pillar.description}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[#D97706]/15 pt-5">
                      {pillar.highlights.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#1C1917]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              idx === 0 ? "text-[#EA580C]" : "text-[#E11D48]"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Active Saffron/Rose Bottom Edge Glow */}
                  <div
                    className={`h-[3px] w-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] transition-opacity duration-500 ${
                      isHighlighted
                        ? "opacity-100"
                        : "opacity-25 group-hover:opacity-80"
                    }`}
                  />
                </article>
              );
            })}
          </div>
        </div>

        {/* Animated Counters Row */}
        <div
          ref={statsRef}
          className="mt-12 grid gap-4 sm:grid-cols-3 sm:gap-6 lg:mt-16"
        >
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="stat-card festive-card group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#EA580C]/40 hover:shadow-[0_18px_42px_rgba(234,88,12,0.1)] sm:p-7"
            >
              {stat.numericTarget !== null ? (
                <div className="flex items-baseline gap-0.5 font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight text-festive-gradient sm:text-5xl">
                  <span
                    className="stat-counter-value"
                    data-target={stat.numericTarget}
                  >
                    {stat.numericTarget}
                  </span>
                  <span>{stat.suffix}</span>
                </div>
              ) : (
                <div className="font-[family-name:var(--font-syne)] text-2xl font-extrabold leading-tight tracking-tight text-festive-gradient sm:text-[1.65rem]">
                  {stat.value}
                </div>
              )}

              <p className="mt-2 font-[family-name:var(--font-syne)] text-base font-bold text-[#1C1917] sm:text-lg">
                {stat.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
