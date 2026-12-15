"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Instagram, X } from "lucide-react";

export interface ActiveVideoModal {
  title: string;
  subtitle?: string;
  youtubeId: string;
  aspect: "16:9" | "9:16";
  externalUrl?: string;
  externalLabel?: string;
}

interface VideoModalProps {
  video: ActiveVideoModal | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#1C1917]/55 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full overflow-hidden rounded-3xl festive-glass-strong shadow-[0_28px_90px_rgba(28,25,23,0.28)] ${
              video.aspect === "9:16" ? "max-w-sm" : "max-w-4xl"
            }`}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#D97706]/15 bg-[#FFFDF8] px-5 py-4">
              <div className="min-w-0">
                <h3 className="truncate font-[family-name:var(--font-syne)] text-base font-bold text-[#1C1917] sm:text-lg">
                  {video.title}
                </h3>
                {video.subtitle && (
                  <p className="truncate text-xs font-medium text-[#EA580C]">
                    {video.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D97706]/20 bg-[#FFF7ED] text-[#1C1917] transition-colors hover:border-[#E11D48]/50 hover:text-[#E11D48] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Video Frame */}
            <div
              className={`relative w-full bg-[#1C1917] ${
                video.aspect === "9:16"
                  ? "aspect-[9/15] max-h-[68vh]"
                  : "aspect-video"
              }`}
            >
              <iframe
                src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            {/* Optional Footer CTA */}
            {video.externalUrl && (
              <div className="flex items-center justify-between gap-3 border-t border-[#D97706]/15 bg-[#FFF7ED] px-5 py-3.5">
                <span className="text-xs font-medium text-[#57534E]">
                  Explore more reels &amp; event clips
                </span>
                <a
                  href={video.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EA580C] to-[#E11D48] px-4 py-2 text-xs font-bold text-white shadow-[0_6px_18px_rgba(225,29,72,0.28)] transition-transform hover:scale-[1.02]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>
                    {video.externalLabel ?? "Watch More on @anchor_piyushjain"}
                  </span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
