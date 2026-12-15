"use client";

import { useEffect, useRef } from "react";
import { ensureGsapRegistered } from "@/lib/gsap";

export function StageSpotlight() {
  const glowRef = useRef<HTMLDivElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();

    // Only activate on desktop devices with fine pointer
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (
      !isFinePointer ||
      prefersReducedMotion ||
      !glowRef.current ||
      !coreRef.current
    ) {
      return;
    }

    const glowEl = glowRef.current;
    const coreEl = coreRef.current;

    const ctx = gsap.context(() => {
      gsap.set([glowEl, coreEl], {
        xPercent: -50,
        yPercent: -50,
        opacity: 0,
      });

      const xGlow = gsap.quickTo(glowEl, "x", {
        duration: 0.75,
        ease: "power3.out",
      });
      const yGlow = gsap.quickTo(glowEl, "y", {
        duration: 0.75,
        ease: "power3.out",
      });
      const xCore = gsap.quickTo(coreEl, "x", {
        duration: 0.25,
        ease: "power2.out",
      });
      const yCore = gsap.quickTo(coreEl, "y", {
        duration: 0.25,
        ease: "power2.out",
      });

      let visible = false;

      const handleMove = (e: MouseEvent) => {
        if (!visible) {
          visible = true;
          gsap.to([glowEl, coreEl], { opacity: 1, duration: 0.4 });
        }
        xGlow(e.clientX);
        yGlow(e.clientY);
        xCore(e.clientX);
        yCore(e.clientY);
      };

      const handleLeave = () => {
        visible = false;
        gsap.to([glowEl, coreEl], { opacity: 0, duration: 0.35 });
      };

      window.addEventListener("mousemove", handleMove, { passive: true });
      document.addEventListener("mouseleave", handleLeave);

      return () => {
        window.removeEventListener("mousemove", handleMove);
        document.removeEventListener("mouseleave", handleLeave);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden md:block"
    >
      {/* Warm marigold-saffron ambient aura */}
      <div
        ref={glowRef}
        className="fixed left-0 top-0 h-[460px] w-[460px] rounded-full opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(234,88,12,0.09) 0%, rgba(225,29,72,0.04) 38%, rgba(255,253,248,0) 72%)",
        }}
      />
      {/* Crisp subtle sunlit halo */}
      <div
        ref={coreRef}
        className="fixed left-0 top-0 h-20 w-20 rounded-full opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(217,119,6,0.12) 0%, rgba(234,88,12,0.03) 55%, rgba(255,253,248,0) 75%)",
        }}
      />
    </div>
  );
}
