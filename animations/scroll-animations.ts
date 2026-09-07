import type { Variants } from "framer-motion";
import { EASINGS } from "@/constants/design-tokens";

/**
 * Headings Scroll Animation:
 * Fade + translateY.
 * Directs visual focus cleanly and triggers strictly once.
 */
export const headingScrollVariants: Variants = {
  hidden: (reducedMotion: boolean) => ({
    opacity: 0,
    y: reducedMotion ? 0 : 24,
  }),
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/**
 * Paragraphs Scroll Animation:
 * Pure opacity reveal.
 * Directs reader attention calmly without layout shifting.
 */
export const paragraphScrollVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.85,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/**
 * Images Scroll Animation:
 * Scale from 0.96 to 1 with smooth cubic bezier expansion.
 */
export const imageScrollVariants: Variants = {
  hidden: (reducedMotion: boolean) => ({
    opacity: 0,
    scale: reducedMotion ? 1 : 0.96,
  }),
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.95,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/**
 * Project Cards Container Scroll Animation:
 * Stagger children orchestration.
 */
export const projectStaggerContainer: Variants = {
  hidden: {},
  visible: (reducedMotion: boolean) => ({
    transition: {
      staggerChildren: reducedMotion ? 0 : 0.18,
      delayChildren: 0.05,
    },
  }),
};

/**
 * Project Card Stagger Child:
 * Smooth arrival per card.
 */
export const projectCardScrollVariants: Variants = {
  hidden: (reducedMotion: boolean) => ({
    opacity: 0,
    y: reducedMotion ? 0 : 28,
  }),
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: EASINGS.easeOutExpo,
    },
  },
};

/**
 * Timeline Spine Scroll Animation:
 * Line grows downward from origin-top.
 */
export const timelineLineGrowVariants: Variants = {
  hidden: {
    scaleY: 0,
  },
  visible: (reducedMotion: boolean) => ({
    scaleY: 1,
    transition: {
      duration: reducedMotion ? 0.2 : 1.2,
      ease: EASINGS.easeOutExpo,
    },
  }),
};

/**
 * Timeline Milestone Item Animation:
 * Subtle node arrival triggering once.
 */
export const timelineItemVariants: Variants = {
  hidden: (reducedMotion: boolean) => ({
    opacity: 0,
    x: reducedMotion ? 0 : 16,
  }),
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.75,
      ease: EASINGS.easeOutExpo,
    },
  },
};
