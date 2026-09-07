import type { Variants } from "framer-motion";

export type AnimationDirection = "up" | "down" | "left" | "right";

export interface MotionVariantOptions {
  distance?: number;
  duration?: number;
  delay?: number;
  ease?: readonly number[] | string;
}

export type MotionVariantsMap = Record<string, Variants>;

export interface ScrollTriggerConfig {
  trigger?: string | Element | null;
  start?: string | number;
  end?: string | number;
  scrub?: boolean | number;
  markers?: boolean;
  pin?: boolean | string | Element;
  anticipatePin?: number;
  toggleActions?: string;
  onEnter?: () => void;
  onLeave?: () => void;
  onEnterBack?: () => void;
  onLeaveBack?: () => void;
  onUpdate?: (self: globalThis.ScrollTrigger) => void;
}

export interface MagneticOptions {
  strength?: number;
  ease?: string;
  duration?: number;
}
