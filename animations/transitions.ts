import { DURATIONS, EASINGS, SPRINGS } from "@/constants/design-tokens";
import type { Transition } from "framer-motion";

export const transitions: Record<string, Transition> = {
  instant: {
    duration: DURATIONS.instant,
    ease: EASINGS.easeOutExpo,
  },
  fast: {
    duration: DURATIONS.fast,
    ease: EASINGS.easeOutExpo,
  },
  smooth: {
    duration: DURATIONS.normal,
    ease: EASINGS.smooth,
  },
  expo: {
    duration: DURATIONS.slow,
    ease: EASINGS.easeOutExpo,
  },
  springGentle: {
    type: "spring",
    ...SPRINGS.gentle,
  },
  springSnappy: {
    type: "spring",
    ...SPRINGS.snappy,
  },
  springBouncy: {
    type: "spring",
    ...SPRINGS.bouncy,
  },
};
