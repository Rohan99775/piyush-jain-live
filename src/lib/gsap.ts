"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

let isRegistered = false;

export function ensureGsapRegistered() {
  if (typeof window !== "undefined" && !isRegistered) {
    gsap.registerPlugin(ScrollTrigger, Flip);
    gsap.config({ nullTargetWarn: false });
    isRegistered = true;
  }
  return { gsap, ScrollTrigger, Flip };
}

export { gsap, ScrollTrigger, Flip };
