"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Eye,
  Instagram,
  Maximize2,
  Play,
  Sparkles,
  Youtube,
} from "lucide-react";
import { ensureGsapRegistered } from "@/lib/gsap";
import {
  siteConfig,
  type InstagramReelItem,
  type YouTubeVideoItem,
} from "@/data/siteConfig";
import type { ActiveVideoModal } from "./VideoModal";

interface MediaShowcaseSectionProps {
  onOpenModal: (video: ActiveVideoModal) => void;
}

export function MediaShowcaseSection({
  onOpenModal,
}: MediaShowcaseSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideoItem>(
    siteConfig.youtubeVideos[0]
  );
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);

  useEffect(() => {
    const { gsap } = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".yt-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#performances",
            start: "top 80%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".reel-card",
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#reels",
            start: "top 82%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSelectVideo = (video: YouTubeVideoItem) => {
    setSelectedVideo(video);
    setInlinePlaying(false);
  };

  const openReelPreviewModal = (reel: InstagramReelItem) => {
    onOpenModal({
      title: reel.title,
      subtitle: `${reel.tag} • ${reel.views}`,
      youtubeId: reel.youtubeFallbackId,
      aspect: "9:16",
      externalUrl: reel.reelUrl,
      externalLabel: `Watch More on ${siteConfig.socials.instagramHandle}`,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#FFFDF8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* ================= PART A: YOUTUBE VIDEO SHOWCASE ================= */}
        <div id="performances" className="scroll-mt-24">
          <div className="yt-reveal mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#EA580C] uppercase">
                <Youtube className="h-4 w-4 text-[#E11D48]" />
                <span>YouTube Live Highlights • {siteConfig.socials.youtubeHandle}</span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl lg:text-5xl">
                Watch the Celebration Energy Live
              </h2>
            </div>

            <a
              href={siteConfig.socials.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full festive-card px-5 py-2.5 text-xs font-bold tracking-wider text-[#1C1917] uppercase transition-all hover:border-[#E11D48]/45 hover:bg-[#FFF7ED] hover:text-[#E11D48]"
            >
              <Youtube className="h-4 w-4 text-[#E11D48]" />
              <span>Subscribe on {siteConfig.socials.youtubeHandle}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="yt-reveal grid gap-6 lg:grid-cols-12">
            {/* Featured Stage Player Frame */}
            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-3xl festive-card">
                <div className="relative aspect-video w-full overflow-hidden bg-[#1C1917]">
                  {inlinePlaying ? (
                    <iframe
                      key={selectedVideo.id}
                      src={`${selectedVideo.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                      title={selectedVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedVideo.thumbnail}
                        alt={selectedVideo.title}
                        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/25 to-transparent" />

                      {/* Center Play Trigger */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.08 }}
                          whileTap={{ scale: 0.94 }}
                          onClick={() => setInlinePlaying(true)}
                          aria-label={`Play ${selectedVideo.title}`}
                          className="group flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-r from-[#EA580C] to-[#E11D48] text-white shadow-[0_14px_40px_rgba(225,29,72,0.48)] ring-8 ring-white/25 transition-all hover:brightness-110 cursor-pointer"
                        >
                          <Play className="ml-1 h-8 w-8 fill-current" />
                        </motion.button>
                      </div>

                      {/* Top Badges */}
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                        <span className="rounded-full bg-white/92 px-3.5 py-1 text-[11px] font-bold tracking-wider text-[#EA580C] uppercase shadow-sm backdrop-blur-md">
                          {selectedVideo.category}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#1C1917]/75 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
                          <Clock className="h-3 w-3 text-[#FBBF24]" />
                          {selectedVideo.duration}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Active Video Metadata Strip */}
                <div className="flex flex-col gap-4 bg-white p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#EA580C] uppercase">
                      {selectedVideo.category}
                    </p>
                    <h3 className="mt-1 font-[family-name:var(--font-syne)] text-xl font-extrabold text-[#1C1917] sm:text-2xl">
                      {selectedVideo.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-[#57534E]">
                      {selectedVideo.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          title: selectedVideo.title,
                          subtitle: `${selectedVideo.category} • ${selectedVideo.duration}`,
                          youtubeId: selectedVideo.id,
                          aspect: "9:16",
                          externalUrl: selectedVideo.watchUrl,
                          externalLabel: "Watch on YouTube Shorts",
                        })
                      }
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-[#D97706]/25 bg-[#FFF7ED] px-4 py-2.5 text-xs font-bold text-[#1C1917] transition-colors hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5 text-[#EA580C]" />
                      <span>Full Vertical View</span>
                    </button>

                    <a
                      href={selectedVideo.watchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 text-xs font-bold text-[#E11D48] hover:text-[#EA580C]"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Switchable Real YouTube Video Cards */}
            <div className="flex min-w-0 flex-col justify-between gap-3.5 lg:col-span-5">
              <div className="flex flex-col gap-3.5">
                {siteConfig.youtubeVideos.map((video, idx) => {
                  const isActive = video.id === selectedVideo.id;
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => handleSelectVideo(video)}
                      className={`group flex w-full min-w-0 items-center gap-3 rounded-2xl p-3 text-left transition-all duration-300 sm:gap-4 sm:p-3.5 cursor-pointer ${
                        isActive
                          ? "border-2 border-[#EA580C] bg-[#FFF7ED] shadow-[0_14px_34px_rgba(234,88,12,0.14)]"
                          : "festive-card hover:border-[#D97706]/45 hover:bg-[#FFF7ED]/50"
                      }`}
                    >
                      <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#1C1917] sm:h-20 sm:w-28">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#1C1917]/35">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                              isActive
                                ? "bg-gradient-to-r from-[#EA580C] to-[#E11D48] text-white"
                                : "bg-white/90 text-[#1C1917] group-hover:bg-[#EA580C] group-hover:text-white"
                            }`}
                          >
                            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                          </span>
                        </div>
                        <span className="absolute bottom-1 right-1 rounded bg-[#1C1917]/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                          {video.duration}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="text-[10px] font-extrabold tracking-[0.18em] text-[#EA580C] uppercase">
                          0{idx + 1} • {video.category}
                        </span>
                        <h4 className="mt-1 line-clamp-2 font-[family-name:var(--font-syne)] text-sm font-extrabold text-[#1C1917] sm:text-base">
                          {video.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#D97706]/20 bg-[#FFF7ED] p-4">
                <p className="flex items-center gap-2 text-xs font-bold text-[#1C1917]">
                  <Sparkles className="h-4 w-4 text-[#EA580C]" />
                  <span>More Wedding, Haldi &amp; Bhajan Sandhya Clips</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  Explore full hosting highlights and devotional performances on{" "}
                  <a
                    href={siteConfig.socials.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#E11D48] underline underline-offset-2 hover:text-[#EA580C]"
                  >
                    {siteConfig.socials.youtubeHandle}
                  </a>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= PART B: INSTAGRAM REELS VERTICAL SHOWCASE (9:16) ================= */}
        <div id="reels" className="mt-24 scroll-mt-24">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-[0.24em] text-[#E11D48] uppercase">
                <Instagram className="h-4 w-4 text-[#E11D48]" />
                <span>Instagram Reels • 9:16 Vertical Previews</span>
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold leading-tight text-[#1C1917] sm:text-4xl">
                Haldi Games, Crowd Hype &amp; Live Stage Moments
              </h2>
            </div>

            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D97706] via-[#EA580C] to-[#E11D48] px-5 py-3 text-xs font-bold tracking-wide text-white shadow-[0_10px_26px_rgba(225,29,72,0.28)] transition-transform hover:scale-[1.02] sm:w-fit sm:text-sm"
            >
              <Instagram className="h-4 w-4 shrink-0" />
              <span>Watch More on {siteConfig.socials.instagramHandle}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>

          {/* Playable Vertical 9:16 Reels — Touch-Scrollable Carousel on Mobile, 3-Col Grid on Desktop */}
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 pt-1 sm:mx-0 sm:gap-5 sm:px-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0">
            {siteConfig.instagramReels.map((reel) => {
              const isPlayingInline = playingReelId === reel.id;

              return (
                <article
                  key={reel.id}
                  className="reel-card group relative flex w-[260px] shrink-0 snap-center flex-col overflow-hidden rounded-[28px] festive-card transition-all duration-300 hover:-translate-y-1 hover:border-[#EA580C]/50 hover:shadow-[0_22px_52px_rgba(234,88,12,0.14)] sm:w-[290px] lg:w-auto"
                >
                  {/* 9:16 Vertical Stage Frame */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[#1C1917]">
                    {isPlayingInline ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${reel.youtubeFallbackId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                        title={reel.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full border-0"
                      />
                    ) : (
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setPlayingReelId(reel.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setPlayingReelId(reel.id);
                          }
                        }}
                        className="relative h-full w-full cursor-pointer"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={reel.poster}
                          alt={reel.title}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/15 to-[#1C1917]/35" />

                        {/* Top Row: Event Tag + Animated EQ Bars */}
                        <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between">
                          <span className="rounded-full bg-white/92 px-3 py-1 text-[10px] font-extrabold tracking-[0.16em] text-[#EA580C] uppercase shadow-sm backdrop-blur-md">
                            {reel.tag}
                          </span>

                          <div
                            aria-hidden="true"
                            className="flex h-7 items-end gap-0.5 rounded-full bg-white/90 px-2.5 py-1.5 shadow-sm backdrop-blur-md"
                          >
                            {[0, 1, 2, 3].map((bar) => (
                              <span
                                key={bar}
                                className="eq-bar w-[2.5px] rounded-full bg-gradient-to-t from-[#E11D48] to-[#D97706]"
                                style={
                                  {
                                    height: `${55 + ((bar * 19) % 45)}%`,
                                    "--eq-delay": `${bar * 0.12}s`,
                                    "--eq-dur": `${0.58 + bar * 0.08}s`,
                                  } as React.CSSProperties
                                }
                              />
                            ))}
                          </div>
                        </div>

                        {/* Center Play Button */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-[#EA580C] to-[#E11D48] text-white shadow-[0_12px_36px_rgba(225,29,72,0.5)] ring-4 ring-white/30 transition-all duration-300 group-hover:scale-110">
                            <Play className="ml-0.5 h-6 w-6 fill-current" />
                          </span>
                        </div>

                        {/* Bottom Reel Caption Overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-4">
                          <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-[#FDE68A]">
                            <Eye className="h-3.5 w-3.5" />
                            <span>{reel.views}</span>
                          </div>
                          <h3 className="font-[family-name:var(--font-syne)] text-lg font-extrabold leading-snug text-white">
                            {reel.title}
                          </h3>
                          <p className="mt-1 line-clamp-2 text-xs text-white/80">
                            {reel.caption}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Direct Instagram & Modal Action Bar */}
                  <div className="flex items-center justify-between gap-2 border-t border-[#D97706]/15 bg-white px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => openReelPreviewModal(reel)}
                      className="text-xs font-bold text-[#57534E] transition-colors hover:text-[#EA580C] cursor-pointer"
                    >
                      Expand Preview
                    </button>
                    <a
                      href={reel.reelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E11D48] transition-colors hover:text-[#EA580C]"
                    >
                      <Instagram className="h-3.5 w-3.5" />
                      <span>Open on Instagram</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
