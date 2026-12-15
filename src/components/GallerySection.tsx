"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  MapPin,
  X,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import {
  siteConfig,
  type GalleryCategory,
  type GalleryItem,
} from "@/data/siteConfig";

export function GallerySection() {
  const [activeCategory, setActiveCategory] =
    useState<GalleryCategory>("All Moments");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<ReturnType<
    ReturnType<typeof ensureGsapRegistered>["Flip"]["getState"]
  > | null>(null);

  const visibleItems = siteConfig.galleryItems.filter(
    (item) => activeCategory === "All Moments" || item.category === activeCategory
  );

  const handleCategoryChange = (category: GalleryCategory) => {
    if (category === activeCategory) return;
    const { Flip } = ensureGsapRegistered();
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll(".gallery-card");
      flipStateRef.current = Flip.getState(cards);
    }
    setActiveCategory(category);
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current || !gridRef.current) return;
    const { gsap, Flip, ScrollTrigger } = ensureGsapRegistered();

    const state = flipStateRef.current;
    flipStateRef.current = null;

    Flip.from(state, {
      duration: 0.62,
      ease: "power3.inOut",
      absolute: true,
      scale: true,
      stagger: 0.03,
      onEnter: (elements) =>
        gsap.fromTo(
          elements,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
        ),
      onLeave: (elements) =>
        gsap.to(elements, {
          opacity: 0,
          scale: 0.9,
          duration: 0.35,
          ease: "power2.in",
        }),
      onComplete: () => {
        ScrollTrigger.refresh();
      },
    });
  }, [activeCategory]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxItem) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight") {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(visibleItems[(idx + 1) % visibleItems.length]);
        }
      } else if (e.key === "ArrowLeft") {
        const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx !== -1) {
          setLightboxItem(
            visibleItems[(idx - 1 + visibleItems.length) % visibleItems.length]
          );
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem, visibleItems]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxItem || visibleItems.length === 0) return;
    const idx = visibleItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    setLightboxItem(
      visibleItems[(idx + dir + visibleItems.length) % visibleItems.length]
    );
  };

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#FFF7ED] py-20 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + Filter Pills */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#EA580C] uppercase">
              <Camera className="h-4 w-4 text-[#E11D48]" />
              <span>Celebration Gallery</span>
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl lg:text-5xl">
              Smiles, Rituals &amp; Joyful Gatherings
            </h2>
          </div>

          {/* GSAP Flip Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery by celebration category"
            className="flex flex-wrap gap-2"
          >
            {siteConfig.galleryCategories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer ${
                    isActive
                      ? "bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] text-white shadow-[0_10px_24px_rgba(234,88,12,0.3)]"
                      : "festive-card text-[#57534E] hover:border-[#EA580C]/45 hover:text-[#1C1917]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Photo Grid */}
        <div
          ref={gridRef}
          className="relative grid grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2 md:grid-cols-4"
        >
          {siteConfig.galleryItems.map((item) => {
            const matches =
              activeCategory === "All Moments" ||
              item.category === activeCategory;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxItem(item)}
                className={`gallery-card group relative overflow-hidden rounded-3xl border border-[#D97706]/20 bg-white text-left shadow-[0_12px_34px_rgba(28,25,23,0.08)] transition-all duration-300 hover:border-[#EA580C] hover:shadow-[0_20px_48px_rgba(234,88,12,0.18)] cursor-pointer ${
                  activeCategory === "All Moments"
                    ? `${item.spanClass} ${item.aspectClass}`
                    : "md:col-span-2 aspect-[16/10]"
                } ${matches ? "block" : "hidden"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={`${item.title} — ${item.venue}`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
                />

                {/* Bottom legibility scrim for white caption text */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Top Corner Badge */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-[#EA580C] uppercase shadow-sm backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/92 text-[#1C1917] opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:text-[#E11D48] group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-bold tracking-[0.16em] text-[#FDE68A] uppercase">
                    {item.eventLabel}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-syne)] text-lg font-extrabold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/80">
                    <MapPin className="h-3.5 w-3.5 text-[#FBBF24]" />
                    <span>{item.venue}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Sunlit Lightbox Viewer */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1C1917]/65 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1C1917] shadow-lg transition-colors hover:bg-[#FFF7ED] hover:text-[#E11D48] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(-1);
              }}
              aria-label="Previous photo"
              className="fixed left-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1C1917] shadow-lg transition-colors hover:bg-[#FFF7ED] hover:text-[#EA580C] sm:flex cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigateLightbox(1);
              }}
              aria-label="Next photo"
              className="fixed right-4 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1C1917] shadow-lg transition-colors hover:bg-[#FFF7ED] hover:text-[#EA580C] sm:flex cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={lightboxItem.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl festive-glass-strong shadow-[0_30px_100px_rgba(28,25,23,0.35)]"
            >
              <div className="relative max-h-[70vh] overflow-hidden bg-[#1C1917]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={lightboxItem.image}
                  alt={lightboxItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-[#D97706]/15 bg-[#FFFDF8] p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <span className="text-[11px] font-extrabold tracking-[0.18em] text-[#EA580C] uppercase">
                    {lightboxItem.category} • {lightboxItem.eventLabel}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-extrabold text-[#1C1917]">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
                    <MapPin className="h-3.5 w-3.5 text-[#E11D48]" />
                    <span>{lightboxItem.venue}</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 sm:hidden">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    className="flex h-10 flex-1 items-center justify-center rounded-full border border-[#D97706]/25 bg-[#FFF7ED] text-xs font-bold text-[#1C1917]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    className="flex h-10 flex-1 items-center justify-center rounded-full border border-[#D97706]/25 bg-[#FFF7ED] text-xs font-bold text-[#1C1917]"
                  >
                    Next
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
