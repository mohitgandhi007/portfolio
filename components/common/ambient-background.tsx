"use client";

import React, { memo } from "react";

/**
 * Ambient Living Background
 *
 * Production-grade, GPU-accelerated background architecture:
 * - Pure black base (#050505)
 * - Multi-layer atmospheric depth
 * - Ultra-slow GPU drifting ambient lights (48s - 64s cycles)
 * - Micro-grain optical texture with gentle organic jitter
 * - Complete prefers-reduced-motion safety
 * - Zero JS animation loop overhead (100% GPU compositor thread, 60+ FPS)
 */
export const AmbientBackground = memo(function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-50 pointer-events-none overflow-hidden select-none bg-[#050505]"
    >
      {/* Layer 1: Foundational Subtle Radial Depth (Static Base Vignette) */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(1300px 850px at 50% 25%, rgba(255, 255, 255, 0.015) 0%, rgba(18, 20, 26, 0.35) 45%, transparent 75%)",
        }}
      />

      {/* Layer 2: Moving Blurred Lights (GPU Compositor Drift) */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Ambient Orb 1: Upper-Left Dusk Drift (48s cycle) */}
        <div
          className="animate-ambient-1 absolute -top-[15%] -left-[10%] w-[650px] h-[650px] rounded-full gpu-accelerated"
          style={{
            background:
              "radial-gradient(circle, rgba(38, 42, 58, 0.16) 0%, rgba(18, 22, 32, 0.06) 50%, transparent 70%)",
            filter: "blur(85px)",
          }}
        />

        {/* Ambient Orb 2: Mid-Right Slate Drift (56s cycle) */}
        <div
          className="animate-ambient-2 absolute top-[35%] -right-[12%] w-[720px] h-[720px] rounded-full gpu-accelerated"
          style={{
            background:
              "radial-gradient(circle, rgba(28, 36, 46, 0.14) 0%, rgba(16, 20, 28, 0.05) 50%, transparent 70%)",
            filter: "blur(95px)",
          }}
        />

        {/* Ambient Orb 3: Bottom-Center Charcoal Drift (64s cycle) */}
        <div
          className="animate-ambient-3 absolute -bottom-[18%] left-[20%] w-[850px] h-[580px] rounded-full gpu-accelerated"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(32, 30, 42, 0.12) 0%, rgba(16, 15, 22, 0.04) 55%, transparent 75%)",
            filter: "blur(100px)",
          }}
        />
      </div>

      {/* Layer 3: Procedural Animated Micro-Grain (Tactile Film Texture) */}
      <div className="absolute -inset-[15%] w-[130%] h-[130%] opacity-[0.032] mix-blend-overlay animate-grain pointer-events-none gpu-accelerated">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <filter id="ambient-micro-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#ambient-micro-grain)" />
        </svg>
      </div>

      {/* Layer 4: Screen Perimeter Vignette (Soft Focal Pull) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, transparent 40%, rgba(5, 5, 5, 0.6) 80%, rgba(5, 5, 5, 0.95) 100%)",
        }}
      />
    </div>
  );
});

AmbientBackground.displayName = "AmbientBackground";
