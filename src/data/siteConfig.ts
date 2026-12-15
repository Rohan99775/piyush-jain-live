export type GalleryCategory =
  | "All Moments"
  | "Weddings & Haldi"
  | "Birthdays & Family"
  | "Devotional & Samaj";

export interface YouTubeVideoItem {
  id: string;
  title: string;
  category: string;
  duration: string;
  embedUrl: string;
  watchUrl: string;
  thumbnail: string;
  description: string;
}

export interface InstagramReelItem {
  id: string;
  title: string;
  tag: string;
  views: string;
  reelUrl: string;
  youtubeFallbackId: string;
  poster: string;
  caption: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  eventLabel: string;
  venue: string;
  category: Exclude<GalleryCategory, "All Moments">;
  image: string;
  spanClass: string;
  aspectClass: string;
}

export interface OccasionPackage {
  id: string;
  title: string;
  description: string;
  tag: string;
  idealFor: string;
  image: string;
  highlights: string[];
  eventPreset: string;
  servicePreset: string;
}

export const siteConfig = {
  brandName: "Anchor Piyush (Monty)",
  shortLogo: "Anchor Piyush Jain",
  tagline: "Professional Event Anchor & Devotional / Celebration Singer",
  heroHeadline: "ONE VOICE. PURE JOY. UNFORGETTABLE CELEBRATIONS.",
  heroHeadlineLines: [
    "ONE VOICE.",
    "PURE JOY.",
    "UNFORGETTABLE CELEBRATIONS.",
  ],
  heroSubheadline:
    "High-energy Wedding & Haldi Anchoring, Family Milestones, Birthday Celebrations, and Soulful Devotional & Cultural Programs for Jain and Hindu Samaj.",
  whatsappNumber: "917415207872",
  displayPhone: "+91 74152 07872",
  whatsappDefaultMessage:
    "Namaste Piyush ji! I'd love to check your availability and booking details for an upcoming family celebration / program.",
  socials: {
    instagram: "https://www.instagram.com/anchor_piyushjain/",
    instagramHandle: "@anchor_piyushjain",
    youtube: "https://www.youtube.com/@PiyushJainMonty",
    youtubeHandle: "@PiyushJainMonty",
    whatsappBase: "https://wa.me/",
  },
  seo: {
    title:
      "Anchor Piyush (Monty) — Event Anchor & Devotional / Celebration Singer",
    description:
      "Book Anchor Piyush (Monty) for high-energy Wedding & Haldi Anchoring, Sangeet Hosting, Birthday Celebrations, and soulful Jain & Hindu Samaj Devotional Programs.",
    keywords: [
      "Anchor Piyush",
      "Anchor Piyush Jain",
      "Piyush Jain Monty",
      "Wedding Anchor",
      "Haldi Anchor",
      "Sangeet Host",
      "Jain Bhajan Singer",
      "Devotional Singer",
      "Bhajan Sandhya Anchor",
      "Birthday Party Anchor",
    ],
  },
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Performances", href: "#performances" },
    { label: "Videos & Reels", href: "#reels" },
    { label: "Gallery", href: "#gallery" },
    { label: "Book Now", href: "#book-now" },
  ],
  hero: {
    eyebrow: "EVENT ANCHOR • DEVOTIONAL & CELEBRATION SINGER",
    backgroundImage:
      "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=2000&q=85",
    showreel: {
      title: "Anchor Piyush (Monty) — Live Hosting Highlights",
      youtubeId: "wDRUy2IVy3g",
      subtitle: "Wedding Stage • Haldi Carnivals • Family Celebrations",
    },
    marqueeItems: [
      "WEDDING ANCHORING",
      "HALDI CARNIVALS",
      "JAIN & HINDU BHAJAN SANDHYA",
      "BIRTHDAY CELEBRATIONS",
      "SANGEET NIGHTS",
      "FAMILY GAMES",
    ],
  },
  stats: [
    {
      label: "Celebrations & Programs Hosted",
      value: "300+",
      numericTarget: 300,
      suffix: "+",
      detail: "Joyful family gatherings, weddings & devotional evenings",
    },
    {
      label: "Weddings & Haldi Carnivals",
      value: "150+",
      numericTarget: 150,
      suffix: "+",
      detail: "High-energy Sangeets, Ring Ceremonies & Haldi fun",
    },
    {
      label: "Specialty",
      value: "Anchor + Devotional Singer",
      numericTarget: null,
      suffix: "",
      detail: "Warm family anchoring & soulful Bhakti melodies in one artist",
    },
  ],
  pillars: [
    {
      id: "anchoring",
      number: "01",
      badge: "PRIMARY CRAFT • 01",
      title: "The Event Anchor",
      subtitle: "Weddings, Haldi Carnivals, Sangeet & Birthdays",
      description:
        "High-energy, family-friendly hosting that brings every generation onto the floor—from grand couple entries and witty family banter to interactive Haldi games and milestone birthday celebrations.",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      highlights: [
        "Wedding Sangeet & Ring Ceremony Hosting",
        "Haldi & Mehendi Interactive Family Games",
        "Milestone Birthdays & Anniversary Galas",
        "Warm, Respectful & Clean Humor for All Ages",
      ],
    },
    {
      id: "singing",
      number: "02",
      badge: "SOULFUL ADD-ON • 02",
      title: "The Devotional & Celebration Singer",
      subtitle: "Jain Samaj, Hindu Religious Programs & Family Functions",
      description:
        "Melodious live singing tailored for sacred and joyous gatherings—performing Jain Bhajans, Bhakti Sandhya, Prabhat Pheri, Sundarkand/Mata Ki Chowki interludes, and classic family melodies.",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85",
      highlights: [
        "Jain Samaj Programs, Mahavir Jayanti & Paryushan Sandhya",
        "Hindu Devotional Evenings, Bhajan Sandhya & Katha Hosting",
        "Traditional Wedding Folk & Blessings Medleys",
        "Seamless Anchoring + Singing Flow in One Artist",
      ],
    },
  ],
  occasions: [
    {
      id: "occ-weddings",
      title: "Weddings, Haldi & Sangeet",
      description:
        "Grand bride-groom entries, fun family challenges, varmala storytelling, and non-stop celebration energy.",
      tag: "Most Booked",
      idealFor: "Haldi Carnival • Sangeet • Ring Ceremony • Varmala",
      image:
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
      highlights: [
        "High-energy Haldi & Mehendi couple and family games",
        "Grand Bride, Groom & family entry scripting and hype",
        "Warm, clean family shayari & varmala storytelling",
        "Traditional wedding folk & celebratory singing medleys",
      ],
      eventPreset: "Wedding / Sangeet / Haldi",
      servicePreset: "Event Anchoring (Primary)",
    },
    {
      id: "occ-devotional",
      title: "Jain & Hindu Devotional Programs",
      description:
        "Dignified stage anchoring paired with soulful Bhajans, Bhakti Geet, and cultural samaj sammelans.",
      tag: "Devotional & Samaj",
      idealFor: "Mahavir Jayanti • Paryushan • Bhajan Sandhya • Mata Ki Chowki",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1000&q=85",
      highlights: [
        "Jain Samaj Bhakti Sandhya, Mahavir Jayanti & Paryushan evenings",
        "Hindu Bhajan Sandhya, Sundarkand & Mata Ki Chowki hosting",
        "Graceful stage anchoring for Samaj Sammelans & Katha programs",
        "Soulful devotional singing with reverent audience participation",
      ],
      eventPreset: "Jain Samaj / Devotional Program",
      servicePreset: "Anchoring + Devotional/Celebration Singing",
    },
    {
      id: "occ-birthdays",
      title: "Birthdays & Family Milestones",
      description:
        "Interactive crowd games, cake-cutting hype, and warm family moments for kids' and milestone birthdays.",
      tag: "Family Celebrations",
      idealFor: "1st & 50th Birthdays • Silver Jubilees • Family Get-Togethers",
      image:
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
      highlights: [
        "Engaging multi-generational crowd games & family trivia",
        "Joyful cake-cutting countdowns & heartfelt family tributes",
        "Clean humor & lively banter loved by kids and elders alike",
        "Classic family melodies & celebratory acoustic dedications",
      ],
      eventPreset: "Birthday / Anniversary Celebration",
      servicePreset: "Event Anchoring (Primary)",
    },
  ] as OccasionPackage[],
  youtubeVideos: [
    {
      id: "wDRUy2IVy3g",
      title: "Behind The Mic: Wedding Stage & Soundcheck",
      category: "Wedding Anchoring",
      duration: "0:20",
      embedUrl: "https://www.youtube.com/embed/wDRUy2IVy3g",
      watchUrl: "https://www.youtube.com/shorts/wDRUy2IVy3g",
      thumbnail: "https://i.ytimg.com/vi/wDRUy2IVy3g/hqdefault.jpg",
      description:
        "Step right onto the wedding stage with Anchor Piyush (Monty) as the lights warm up, mics go live, and the celebration begins.",
    },
    {
      id: "n_A2x6fVq2g",
      title: "Haldi Carnival: High-Energy Guest Games",
      category: "Haldi & Sangeet",
      duration: "0:30",
      embedUrl: "https://www.youtube.com/embed/n_A2x6fVq2g",
      watchUrl: "https://www.youtube.com/shorts/n_A2x6fVq2g",
      thumbnail: "https://i.ytimg.com/vi/n_A2x6fVq2g/hqdefault.jpg",
      description:
        "Pure marigold joy and roaring laughter as both sides of the family jump into high-energy Haldi challenges.",
    },
    {
      id: "v8q2nvW6e0I",
      title: "Interactive Crowd Games & Family Shayari",
      category: "Family Celebrations",
      duration: "1:00",
      embedUrl: "https://www.youtube.com/embed/v8q2nvW6e0I",
      watchUrl: "https://www.youtube.com/shorts/v8q2nvW6e0I",
      thumbnail: "https://i.ytimg.com/vi/v8q2nvW6e0I/hqdefault.jpg",
      description:
        "Warm family shayari, spontaneous crowd engagement, and clean interactive fun that keeps every table smiling.",
    },
  ] as YouTubeVideoItem[],
  instagramReels: [
    {
      id: "reel-1",
      title: "Few Things Every Anchor Does",
      tag: "Wedding Stage",
      views: "1.7K+ Views",
      reelUrl: "https://www.instagram.com/anchor_piyushjain/",
      youtubeFallbackId: "wDRUy2IVy3g",
      poster: "https://i.ytimg.com/vi/wDRUy2IVy3g/hqdefault.jpg",
      caption:
        "Behind-the-scenes stage energy, soundcheck rituals, and getting the whole wedding hall buzzing before entry time.",
    },
    {
      id: "reel-2",
      title: "Dangal Haldi Push-Up Challenge",
      tag: "Haldi Function",
      views: "1.2K+ Views",
      reelUrl: "https://www.instagram.com/anchor_piyushjain/",
      youtubeFallbackId: "n_A2x6fVq2g",
      poster: "https://i.ytimg.com/vi/n_A2x6fVq2g/hqdefault.jpg",
      caption:
        "Non-stop cheers and friendly rivalry during our signature Haldi Carnival challenge with the bride & groom squads.",
    },
    {
      id: "reel-3",
      title: "Grand Ceremony Hosting & Crowd Hype",
      tag: "Live Hosting",
      views: "Featured",
      reelUrl: "https://www.instagram.com/anchor_piyushjain/",
      youtubeFallbackId: "v8q2nvW6e0I",
      poster: "https://i.ytimg.com/vi/v8q2nvW6e0I/hqdefault.jpg",
      caption:
        "Heartfelt family shayari, playful interactive games, and seamless stage command across every wedding ritual.",
    },
  ] as InstagramReelItem[],
  galleryCategories: [
    "All Moments",
    "Weddings & Haldi",
    "Birthdays & Family",
    "Devotional & Samaj",
  ] as GalleryCategory[],
  galleryItems: [
    {
      id: "gal-1",
      title: "Grand Royal Wedding Entry & Varmala",
      eventLabel: "Wedding Anchoring",
      venue: "Royal Wedding Celebration",
      category: "Weddings & Haldi",
      image:
        "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1400&q=85",
      spanClass: "md:col-span-2 md:row-span-2",
      aspectClass: "aspect-[4/3] md:aspect-auto md:min-h-[440px]",
    },
    {
      id: "gal-2",
      title: "Bhakti Sandhya & Devotional Evening",
      eventLabel: "Jain & Hindu Samaj Program",
      venue: "Devotional Sandhya",
      category: "Devotional & Samaj",
      image:
        "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[212px]",
    },
    {
      id: "gal-3",
      title: "Joyful Birthday Cake-Cutting & Games",
      eventLabel: "Milestone Birthday Celebration",
      venue: "Family Celebration Hall",
      category: "Birthdays & Family",
      image:
        "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[212px]",
    },
    {
      id: "gal-4",
      title: "Haldi Carnival & Marigold Festivities",
      eventLabel: "Haldi & Mehendi Hosting",
      venue: "Sunlit Courtyard Carnival",
      category: "Weddings & Haldi",
      image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
      spanClass: "md:col-span-2",
      aspectClass: "aspect-[16/9] md:min-h-[240px]",
    },
    {
      id: "gal-5",
      title: "Paryushan & Mahavir Jayanti Sandhya",
      eventLabel: "Jain Samaj Cultural Program",
      venue: "Samaj Bhawan Auditorium",
      category: "Devotional & Samaj",
      image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[240px]",
    },
    {
      id: "gal-6",
      title: "Silver Jubilee Family Toast",
      eventLabel: "25th Anniversary Hosting",
      venue: "Grand Family Banquet",
      category: "Birthdays & Family",
      image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[240px]",
    },
    {
      id: "gal-7",
      title: "Sangeet Night Family Dance Battles",
      eventLabel: "Wedding Sangeet Anchoring",
      venue: "Festive Ballroom Stage",
      category: "Weddings & Haldi",
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
      spanClass: "md:col-span-2",
      aspectClass: "aspect-[16/9] md:min-h-[260px]",
    },
    {
      id: "gal-8",
      title: "Soulful Bhajan & Sundarkand Interludes",
      eventLabel: "Hindu Devotional Singing",
      venue: "Sacred Bhakti Gathering",
      category: "Devotional & Samaj",
      image:
        "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1000&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[260px]",
    },
    {
      id: "gal-9",
      title: "All-Ages Birthday Games & Laughter",
      eventLabel: "Family Milestone Evening",
      venue: "Celebration Lawn",
      category: "Birthdays & Family",
      image:
        "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1000&q=85",
      spanClass: "md:col-span-1",
      aspectClass: "aspect-[4/3] md:min-h-[260px]",
    },
  ] as GalleryItem[],
  bookingOptions: {
    eventTypes: [
      "Wedding / Sangeet / Haldi",
      "Jain Samaj / Devotional Program",
      "Hindu Bhajan / Religious Program",
      "Birthday / Anniversary Celebration",
      "Other Family Event",
    ],
    services: [
      "Event Anchoring (Primary)",
      "Anchoring + Devotional/Celebration Singing",
      "Devotional / Bhajan Singing",
    ],
  },
};

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, "");
  return `${siteConfig.socials.whatsappBase}${cleanNumber}?text=${encodeURIComponent(
    message
  )}`;
}
