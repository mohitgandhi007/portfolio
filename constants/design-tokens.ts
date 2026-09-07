/**
 * Enterprise-Level Design System Tokens
 * Strictly engineered around an 8px baseline grid with intentional scales.
 */

// ============================================================================
// 1. Spacing Scale (8px Grid with intentional 4px half-steps for micro-spacing)
// ============================================================================
export const SPACING = {
  0: "0rem", // 0px
  0.5: "0.125rem", // 2px  (hairline offsets)
  1: "0.25rem", // 4px  (half-step: micro tag padding, tight icon gaps)
  1.5: "0.375rem", // 6px  (sub-base: compact inline tag padding)
  2: "0.5rem", // 8px  (1 GRID UNIT: button Y padding, icon gaps)
  2.5: "0.625rem", // 10px (sub-base: input compact padding)
  3: "0.75rem", // 12px (1.5 GRID UNITS: form control padding)
  4: "1rem", // 16px (2 GRID UNITS: standard padding, button X padding)
  5: "1.25rem", // 20px (2.5 GRID UNITS: compact card padding)
  6: "1.5rem", // 24px (3 GRID UNITS: card padding, element stack margins)
  7: "1.75rem", // 28px (3.5 GRID UNITS: medium component padding)
  8: "2rem", // 32px (4 GRID UNITS: grid gutters, dialog padding)
  9: "2.25rem", // 36px (4.5 GRID UNITS: generous card padding)
  10: "2.5rem", // 40px (5 GRID UNITS: component block separation)
  12: "3rem", // 48px (6 GRID UNITS: section sub-blocks)
  14: "3.5rem", // 56px (7 GRID UNITS: banner internal padding)
  16: "4rem", // 64px (8 GRID UNITS: compact section vertical padding)
  20: "5rem", // 80px (10 GRID UNITS: standard section vertical padding)
  24: "6rem", // 96px (12 GRID UNITS: large section vertical padding)
  28: "7rem", // 112px (14 GRID UNITS: generous page spacing)
  32: "8rem", // 128px (16 GRID UNITS: hero section top/bottom padding)
  40: "10rem", // 160px (20 GRID UNITS: major layout separation)
  48: "12rem", // 192px (24 GRID UNITS: monumental page breaks)
  56: "14rem", // 224px (28 GRID UNITS: expansive showcase spacing)
  64: "16rem", // 256px (32 GRID UNITS: maximum container separation)
} as const;

export const SPACING_PX = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
  40: 160,
  48: 192,
  56: 224,
  64: 256,
} as const;

// ============================================================================
// 2. Typography Scale (Sizes, Line Heights, Letter Spacings, Weights)
// ============================================================================
export const TYPOGRAPHY = {
  fonts: {
    sans: "var(--font-sans)",
    heading: "var(--font-heading)",
    mono: "var(--font-mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace)",
  },
  sizes: {
    xs: {
      fontSize: "0.75rem", // 12px
      lineHeight: "1rem", // 16px
      letterSpacing: "0.01em",
    },
    sm: {
      fontSize: "0.875rem", // 14px
      lineHeight: "1.25rem", // 20px
      letterSpacing: "0em",
    },
    base: {
      fontSize: "1rem", // 16px
      lineHeight: "1.5rem", // 24px
      letterSpacing: "-0.011em",
    },
    lg: {
      fontSize: "1.125rem", // 18px
      lineHeight: "1.75rem", // 28px
      letterSpacing: "-0.014em",
    },
    xl: {
      fontSize: "1.25rem", // 20px
      lineHeight: "1.75rem", // 28px
      letterSpacing: "-0.017em",
    },
    "2xl": {
      fontSize: "1.5rem", // 24px
      lineHeight: "2rem", // 32px
      letterSpacing: "-0.021em",
    },
    "3xl": {
      fontSize: "1.875rem", // 30px
      lineHeight: "2.25rem", // 36px
      letterSpacing: "-0.022em",
    },
    "4xl": {
      fontSize: "2.25rem", // 36px
      lineHeight: "2.75rem", // 44px
      letterSpacing: "-0.024em",
    },
    "5xl": {
      fontSize: "3rem", // 48px
      lineHeight: "3.25rem", // 52px
      letterSpacing: "-0.026em",
    },
    "6xl": {
      fontSize: "3.75rem", // 60px
      lineHeight: "4rem", // 64px
      letterSpacing: "-0.028em",
    },
    "7xl": {
      fontSize: "4.5rem", // 72px
      lineHeight: "4.75rem", // 76px
      letterSpacing: "-0.030em",
    },
    "8xl": {
      fontSize: "6rem", // 96px
      lineHeight: "6.25rem", // 100px
      letterSpacing: "-0.032em",
    },
    display: {
      fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
      lineHeight: "1.02",
      letterSpacing: "-0.035em",
    },
  },
  weights: {
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
  },
} as const;

// ============================================================================
// 3. Border Radius Scale
// ============================================================================
export const RADIUS = {
  none: "0px",
  xs: "0.125rem", // 2px  (micro-corners)
  sm: "0.25rem", // 4px  (tags, badges)
  md: "0.5rem", // 8px  (inputs, small buttons)
  lg: "0.75rem", // 12px (standard buttons, cards)
  xl: "1rem", // 16px (feature cards, dropdown menus)
  "2xl": "1.5rem", // 24px (dialogs, large showcase cards)
  "3xl": "2rem", // 32px (floating hero surfaces)
  full: "9999px", // full pill / circular avatar
} as const;

// ============================================================================
// 4. Shadow & Elevation Scale (Multi-Tier Light & Dark Ambient System)
// ============================================================================
export const SHADOWS = {
  none: "none",
  elevation0: "none",
  elevation1: "0 1px 2px 0 rgb(0 0 0 / 0.05)",
  elevation2: "0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
  elevation3: "0 10px 15px -3px rgb(0 0 0 / 0.10), 0 4px 6px -4px rgb(0 0 0 / 0.06)",
  elevation4: "0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.06)",
  elevation5: "0 25px 50px -12px rgb(0 0 0 / 0.25)",
  inner: "inset 0 2px 4px 0 rgb(0 0 0 / 0.06)",
  glowBrandSm: "0 0 16px -2px var(--color-brand-glow)",
  glowBrandMd: "0 0 32px -4px var(--color-brand-glow)",
  glowBrandLg: "0 0 64px -8px var(--color-brand-glow)",
} as const;

// ============================================================================
// 5. Animation Duration Scale
// ============================================================================
export const DURATIONS = {
  instant: 0.1, // 100ms (state toggles, radio/checkbox)
  fast: 0.2, // 200ms (button hovers, micro-interactions)
  normal: 0.35, // 350ms (dropdowns, accordions, standard transitions)
  slow: 0.5, // 500ms (page transitions, drawer sliding, modal reveals)
  deliberate: 0.8, // 800ms (hero entrance, complex choreographed sequences)
  gentle: 1.2, // 1200ms (ambient looping animations, slow morphs)
} as const;

export const DURATIONS_MS = {
  instant: 100,
  fast: 200,
  normal: 350,
  slow: 500,
  deliberate: 800,
  gentle: 1200,
} as const;

// ============================================================================
// 6. Easing Curves (Cubic Bezier definitions for GSAP, Motion, and CSS)
// ============================================================================
export const EASINGS = {
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  easeInOutCirc: [0.85, 0, 0.15, 1] as const,
  easeOutQuart: [0.25, 1, 0.5, 1] as const,
  easeInOutQuart: [0.76, 0, 0.24, 1] as const,
  smooth: [0.22, 1, 0.36, 1] as const,

  css: {
    easeOutExpo: "cubic-bezier(0.16, 1, 0.3, 1)",
    easeInOutCirc: "cubic-bezier(0.85, 0, 0.15, 1)",
    easeOutQuart: "cubic-bezier(0.25, 1, 0.5, 1)",
    easeInOutQuart: "cubic-bezier(0.76, 0, 0.24, 1)",
    smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
} as const;

// ============================================================================
// 7. Spring Physics Presets
// ============================================================================
export const SPRINGS = {
  gentle: { stiffness: 120, damping: 14, mass: 1 },
  snappy: { stiffness: 300, damping: 25, mass: 0.8 },
  bouncy: { stiffness: 400, damping: 12, mass: 1 },
  magnetic: { stiffness: 180, damping: 18, mass: 0.5 },
} as const;

// ============================================================================
// 8. Z-Index Scale (Systematic Layering Hierarchy)
// ============================================================================
export const Z_INDEX = {
  behind: -1,
  base: 0,
  surface: 1,
  content: 10,
  dock: 50,
  sticky: 100,
  header: 200,
  dropdown: 300,
  drawer: 400,
  modalBackdrop: 500,
  modal: 600,
  popover: 700,
  tooltip: 800,
  toast: 900,
  cursor: 9999,
} as const;

// ============================================================================
// 9. Opacity Scale
// ============================================================================
export const OPACITY = {
  0: "0",
  disabled: "0.38",
  muted: "0.50",
  subtle: "0.70",
  active: "0.85",
  solid: "1.0",
} as const;

// ============================================================================
// 10. Container Widths (Ergonomic Constraints)
// ============================================================================
export const CONTAINERS = {
  xs: "30rem", // 480px  (narrow cards, auth forms)
  sm: "40rem", // 640px  (single column reading, compact form)
  md: "48rem", // 768px  (standard article / feature box)
  lg: "64rem", // 1024px (standard layout container)
  xl: "80rem", // 1280px (wide desktop container)
  "2xl": "90rem", // 1440px (expansive showcase container)
  full: "100%",
  prose: "65ch", // ergonomic reading column line length
} as const;

// ============================================================================
// 11. Breakpoints
// ============================================================================
export const BREAKPOINTS = {
  xs: 375, // compact mobile
  sm: 640, // large mobile / phablet
  md: 768, // tablet portrait
  lg: 1024, // tablet landscape / small laptop
  xl: 1280, // standard desktop
  "2xl": 1536, // large desktop
  "3xl": 1920, // ultrawide monitor
} as const;

// ============================================================================
// 12. Semantic Color Palette Tokens (OKLCH Color Space)
// ============================================================================
export const COLORS = {
  neutral: {
    50: "oklch(0.985 0.002 260)",
    100: "oklch(0.95 0.005 260)",
    200: "oklch(0.90 0.008 260)",
    300: "oklch(0.80 0.010 260)",
    400: "oklch(0.65 0.012 260)",
    500: "oklch(0.50 0.014 260)",
    600: "oklch(0.38 0.012 260)",
    700: "oklch(0.26 0.010 260)",
    800: "oklch(0.18 0.008 260)",
    900: "oklch(0.13 0.006 260)",
    950: "oklch(0.09 0.005 260)",
  },
  brand: {
    primary: "oklch(0.62 0.22 265)", // Cyber indigo / electric violet
    primaryLight: "oklch(0.70 0.20 265)",
    primaryDark: "oklch(0.48 0.24 265)",
    secondary: "oklch(0.68 0.16 195)", // Electric cyan / turquoise
    accent: "oklch(0.72 0.18 150)", // Mint highlight
  },
  semantic: {
    success: "oklch(0.65 0.18 145)",
    warning: "oklch(0.75 0.16 75)",
    error: "oklch(0.60 0.22 25)",
    info: "oklch(0.65 0.16 230)",
  },
} as const;

// ============================================================================
// 13. Smooth Scroll Lenis Configuration (Apple.com-Calibrated Physics)
// ============================================================================
export const LENIS_CONFIG = {
  duration: 1.15, // Apple weighted inertia decay
  easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)), // Exponential deceleration curve
  smoothWheel: true,
  wheelMultiplier: 0.95, // Refined mouse wheel coefficient preventing jumps
  touchMultiplier: 1.0, // 1:1 hardware touch response
  syncTouch: false, // Preserves native touch/trackpad hardware momentum without artificial lag
  orientation: "vertical" as const,
  gestureOrientation: "vertical" as const,
  infinite: false,
  autoResize: true,
  autoRaf: false, // Driven synchronously via GSAP ticker
  anchors: true, // Seamless anchor scroll handling
  stopInertiaOnNavigate: true,
  respectReducedMotion: true, // Native WCAG accessibility compliance
} as const;

