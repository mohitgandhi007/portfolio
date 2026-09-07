import type Lenis from "lenis";
import { gsap, ScrollTrigger, getGSAP } from "@/lib/gsap";

/**
 * Synchronizes Lenis smooth scroll with GSAP ScrollTrigger.
 * - Updates ScrollTrigger on every Lenis scroll event
 * - Drives Lenis RAF synchronously through GSAP ticker (time * 1000)
 * - Disables GSAP lagSmoothing to prevent frame dropping & drift during rapid scrolling
 * - Listens for window resize and orientation change to refresh dimensions
 */
export function syncLenisWithGSAP(lenis: Lenis): () => void {
  if (typeof window === "undefined") return () => {};

  getGSAP();

  // 1. Update ScrollTrigger on every scroll frame
  const handleScroll = () => {
    ScrollTrigger.update();
  };

  // 2. Synchronize GSAP ticker loop with Lenis
  const updateTicker = (time: number) => {
    lenis.raf(time * 1000);
  };

  // 3. Keep layout dimensions in sync on resize & orientation change
  const handleResize = () => {
    lenis.resize();
    ScrollTrigger.refresh();
  };

  lenis.on("scroll", handleScroll);
  gsap.ticker.add(updateTicker);
  gsap.ticker.lagSmoothing(0);

  window.addEventListener("resize", handleResize, { passive: true });
  window.addEventListener("orientationchange", handleResize, { passive: true });

  // Initial synchronization
  ScrollTrigger.refresh();

  return () => {
    lenis.off("scroll", handleScroll);
    gsap.ticker.remove(updateTicker);
    window.removeEventListener("resize", handleResize);
    window.removeEventListener("orientationchange", handleResize);
  };
}
