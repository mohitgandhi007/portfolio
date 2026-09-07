import type { ReactNode } from "react";
import {
  SPACING,
  TYPOGRAPHY,
  RADIUS,
  SHADOWS,
  DURATIONS,
  Z_INDEX,
  OPACITY,
  CONTAINERS,
  BREAKPOINTS,
} from "@/constants/design-tokens";

export type Theme = "light" | "dark" | "system";

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

// Design System Token Types
export type SpacingKey = keyof typeof SPACING;
export type TypographySize = keyof typeof TYPOGRAPHY.sizes;
export type TypographyWeight = keyof typeof TYPOGRAPHY.weights;
export type RadiusKey = keyof typeof RADIUS;
export type ShadowKey = keyof typeof SHADOWS;
export type DurationKey = keyof typeof DURATIONS;
export type ZIndexKey = keyof typeof Z_INDEX;
export type OpacityKey = keyof typeof OPACITY;
export type ContainerKey = keyof typeof CONTAINERS;
export type BreakpointKey = keyof typeof BREAKPOINTS;

export * from "./animation";
