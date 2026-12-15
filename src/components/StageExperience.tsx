"use client";

import { useCallback, useState } from "react";
import { siteConfig, type OccasionPackage } from "@/data/siteConfig";
import { SmoothScrollProvider, scrollToSection } from "./SmoothScrollProvider";
import { StageSpotlight } from "./StageSpotlight";
import { PreloaderCurtain } from "./PreloaderCurtain";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { DualPersonaSection } from "./DualPersonaSection";
import { MediaShowcaseSection } from "./MediaShowcaseSection";
import { GallerySection } from "./GallerySection";
import { PackagesSection } from "./PackagesSection";
import { BookingSection } from "./BookingSection";
import { FooterAndMobileBar } from "./FooterAndMobileBar";
import { VideoModal, type ActiveVideoModal } from "./VideoModal";

export function StageExperience() {
  const [heroReady, setHeroReady] = useState(false);
  const [activeVideo, setActiveVideo] = useState<ActiveVideoModal | null>(null);
  const [bookingPreset, setBookingPreset] = useState<{
    eventType: string;
    serviceNeeded: string;
    nonce: number;
  } | null>(null);

  const handlePreloaderComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleWatchShowreel = useCallback(() => {
    setActiveVideo({
      title: siteConfig.hero.showreel.title,
      subtitle: siteConfig.hero.showreel.subtitle,
      youtubeId: siteConfig.hero.showreel.youtubeId,
      aspect: "9:16",
      externalUrl: siteConfig.socials.youtube,
      externalLabel: `Watch More on ${siteConfig.socials.youtubeHandle}`,
    });
  }, []);

  const handleSelectPackage = useCallback((pkg: OccasionPackage) => {
    setBookingPreset({
      eventType: pkg.eventPreset,
      serviceNeeded: pkg.servicePreset,
      nonce: Date.now(),
    });
    scrollToSection("#book-now");
  }, []);

  return (
    <SmoothScrollProvider>
      <PreloaderCurtain onComplete={handlePreloaderComplete} />
      <StageSpotlight />
      <Navbar />

      <main className="relative z-10 min-h-screen w-full overflow-x-hidden bg-[#FFFDF8]">
        <HeroSection
          ready={heroReady}
          onWatchShowreel={handleWatchShowreel}
        />
        <DualPersonaSection />
        <MediaShowcaseSection onOpenModal={setActiveVideo} />
        <GallerySection />
        <PackagesSection onSelectPackage={handleSelectPackage} />
        <BookingSection preset={bookingPreset} />
      </main>

      <FooterAndMobileBar />
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </SmoothScrollProvider>
  );
}
