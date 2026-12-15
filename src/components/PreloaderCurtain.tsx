"use client";

import { useEffect, useRef, useState } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

interface PreloaderCurtainProps {
  onComplete: () => void;
}

const EQ_BARS = [
  { height: 42, delay: "0.00s", dur: "0.52s" },
  { height: 78, delay: "0.08s", dur: "0.46s" },
  { height: 96, delay: "0.14s", dur: "0.58s" },
  { height: 64, delay: "0.05s", dur: "0.49s" },
  { height: 100, delay: "0.18s", dur: "0.44s" },
  { height: 72, delay: "0.10s", dur: "0.54s" },
  { height: 88, delay: "0.22s", dur: "0.48s" },
  { height: 54, delay: "0.06s", dur: "0.51s" },
  { height: 38, delay: "0.16s", dur: "0.56s" },
];

export function PreloaderCurtain({ onComplete }: PreloaderCurtainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      setDismissed(true);
      onComplete();
      return;
    }

    const { gsap } = ensureGsapRegistered();
    const container = containerRef.current;
    if (!container) return;

    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          setDismissed(true);
        },
      });

      tl.fromTo(
        ".preloader-eq",
        { scaleY: 0, opacity: 0 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.35,
          stagger: 0.03,
          ease: "power3.out",
        },
        0
      )
        .fromTo(
          ".preloader-word",
          { yPercent: 115, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.52,
            stagger: 0.07,
            ease: "power4.out",
          },
          0.1
        )
        .fromTo(
          ".preloader-sub",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" },
          0.32
        )
        .fromTo(
          ".preloader-progress",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.72, ease: "power2.inOut" },
          0.08
        )
        .call(() => onComplete(), [], 0.85)
        .to(
          container,
          {
            yPercent: -100,
            duration: 0.52,
            ease: "power4.inOut",
          },
          0.78
        );
    }, containerRef);

    return () => {
      document.body.style.overflow = "";
      ctx.revert();
    };
  }, [onComplete]);

  if (dismissed) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading Anchor Piyush (Monty)"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFDF8] px-6 will-change-transform"
    >
      {/* Sunlit marigold & rose glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(234,88,12,0.14) 0%, rgba(225,29,72,0.06) 35%, rgba(255,253,248,0) 68%)",
        }}
      />

      <div className="relative z-10 flex flex-col items-center">
        {/* Festive Soundwave Equalizer */}
        <div
          aria-hidden="true"
          className="mb-7 flex h-12 items-end justify-center gap-1.5"
        >
          {EQ_BARS.map((bar, idx) => (
            <span
              key={idx}
              className="preloader-eq eq-bar w-1.5 rounded-full bg-gradient-to-t from-[#E11D48] via-[#EA580C] to-[#F59E0B]"
              style={
                {
                  height: `${bar.height}%`,
                  "--eq-delay": bar.delay,
                  "--eq-dur": bar.dur,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Kinetic Artist Name Reveal */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 overflow-hidden">
          {["ANCHOR", "PIYUSH"].map((word, idx) => (
            <span key={word} className="overflow-hidden py-1">
              <span
                className={`preloader-word inline-block font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-[0.12em] sm:text-6xl ${
                  idx === 1 ? "text-festive-gradient" : "text-[#1C1917]"
                }`}
              >
                {word}
              </span>
            </span>
          ))}
        </div>

        <p className="preloader-sub mt-3 text-center text-xs font-semibold tracking-[0.28em] text-[#57534E] uppercase">
          EVENT ANCHOR • DEVOTIONAL &amp; CELEBRATION SINGER
        </p>

        {/* Saffron-Rose Sweep Line */}
        <div className="mt-7 h-[3px] w-48 overflow-hidden rounded-full bg-[#D97706]/15">
          <div className="preloader-progress h-full w-full origin-left bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48]" />
        </div>
      </div>
    </div>
  );
}
