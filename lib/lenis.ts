import { LENIS_CONFIG } from "@/constants/design-tokens";
import type { LenisOptions } from "lenis";

/**
 * Production-ready Lenis options calibrated for Apple.com-grade scroll behavior:
 * - Exponential decay curve (1.15s duration)
 * - 1:1 hardware momentum on touch & trackpad (syncTouch: false)
 * - Anti-jump wheel multiplier (0.95)
 * - Nested scroll safety via [data-lenis-prevent]
 * - Keyboard navigation compliance
 * - Respects prefers-reduced-motion
 */
export const defaultLenisOptions: LenisOptions = {
  duration: LENIS_CONFIG.duration,
  easing: LENIS_CONFIG.easing,
  smoothWheel: LENIS_CONFIG.smoothWheel,
  wheelMultiplier: LENIS_CONFIG.wheelMultiplier,
  touchMultiplier: LENIS_CONFIG.touchMultiplier,
  syncTouch: LENIS_CONFIG.syncTouch,
  orientation: LENIS_CONFIG.orientation,
  gestureOrientation: LENIS_CONFIG.gestureOrientation,
  infinite: LENIS_CONFIG.infinite,
  autoResize: LENIS_CONFIG.autoResize,
  autoRaf: LENIS_CONFIG.autoRaf,
  anchors: LENIS_CONFIG.anchors,
  stopInertiaOnNavigate: LENIS_CONFIG.stopInertiaOnNavigate,
  respectReducedMotion: LENIS_CONFIG.respectReducedMotion,
  prevent: (node: HTMLElement) =>
    node.hasAttribute("data-lenis-prevent") ||
    Boolean(node.closest("[data-lenis-prevent]")),
};
