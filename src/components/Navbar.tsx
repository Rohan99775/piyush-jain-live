"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck2, Menu, Sparkles, X } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { scrollToSection } from "./SmoothScrollProvider";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [magnetPos, setMagnetPos] = useState({ x: 0, y: 0 });
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setMagnetPos({ x: relX * 0.24, y: relY * 0.28 });
  };

  const resetMagnet = () => setMagnetPos({ x: 0, y: 0 });

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "festive-glass-strong shadow-[0_14px_40px_rgba(28,25,23,0.1)]"
              : "festive-glass shadow-[0_8px_28px_rgba(28,25,23,0.06)]"
          }`}
        >
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("#hero");
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E11D48] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#E11D48]" />
            </span>
            <span className="font-[family-name:var(--font-syne)] text-base font-extrabold tracking-[0.1em] text-[#1C1917] transition-colors group-hover:text-[#EA580C] sm:text-lg">
              {siteConfig.shortLogo}
            </span>
          </a>

          {/* Desktop Anchor Links */}
          <ul className="hidden items-center gap-7 lg:flex">
            {siteConfig.navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="group relative py-1 text-sm font-semibold text-[#57534E] transition-colors hover:text-[#1C1917]"
                >
                  {link.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] transition-transform duration-300 group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          {/* Right CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <motion.button
              ref={btnRef}
              type="button"
              onMouseMove={handleMagneticMove}
              onMouseLeave={resetMagnet}
              animate={{ x: magnetPos.x, y: magnetPos.y }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 18,
                mass: 0.4,
              }}
              whileTap={{ scale: 0.96 }}
              onClick={() => handleNavClick("#book-now")}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-4 py-2 text-xs font-bold tracking-wide text-white shadow-[0_8px_24px_rgba(234,88,12,0.32)] transition-shadow hover:shadow-[0_12px_32px_rgba(225,29,72,0.38)] sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer"
            >
              <CalendarCheck2 className="h-4 w-4 transition-transform duration-300 group-hover:rotate-[-8deg]" />
              <span>Check Date</span>
            </motion.button>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D97706]/20 bg-[#FFF7ED] text-[#1C1917] transition-colors hover:border-[#EA580C]/50 hover:text-[#EA580C] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sunlit Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-4 top-20 z-50 rounded-3xl festive-glass-strong p-6 shadow-[0_24px_60px_rgba(28,25,23,0.16)] lg:hidden"
          >
            <div className="mb-4 flex items-center gap-2 text-[11px] font-bold tracking-[0.24em] text-[#EA580C] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#E11D48]" />
              <span>{siteConfig.brandName}</span>
            </div>
            <ul className="flex flex-col gap-1">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="flex items-center justify-between rounded-2xl px-4 py-3.5 font-[family-name:var(--font-syne)] text-lg font-bold text-[#1C1917] transition-colors hover:bg-[#FFF7ED] hover:text-[#EA580C]"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-sans text-[#EA580C]">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => handleNavClick("#book-now")}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] py-3.5 text-sm font-bold text-white shadow-[0_10px_28px_rgba(234,88,12,0.3)] cursor-pointer"
            >
              <CalendarCheck2 className="h-4 w-4" />
              <span>Check Availability for Your Event</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
