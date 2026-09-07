"use client";

import React from "react";
import { HeroAmbientGlow } from "./hero-ambient-glow";
import { HeroHeading } from "./hero-heading";
import { HeroStatement } from "./hero-statement";
import { HeroScrollIndicator } from "./hero-scroll-indicator";

/**
 * Editorial Hero Section
 *
 * Requirements:
 * - Exactly 100vh height (100dvh)
 * - Massive typography with line-by-line mask reveal
 * - Editorial spacing and high-contrast craftsmanship
 * - Interactive cursor-influenced ambient glow
 * - Synchronized ~2-second entrance orchestration
 * - No gimmicks (no typing, no rotating cubes, no neon)
 */
export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative w-full h-screen min-h-[100dvh] max-h-[100dvh] flex flex-col justify-between overflow-hidden px-6 sm:px-10 md:px-16 lg:px-20 pt-24 sm:pt-28 md:pt-32 pb-6 sm:pb-8"
    >
      {/* Interactive Cursor-Influenced Ambient Lighting */}
      <HeroAmbientGlow />

      {/* Main Editorial Content Group */}
      <div className="flex-1 flex flex-col justify-center gap-8 sm:gap-12 md:gap-14 lg:gap-16">
        {/* Massive Headline (Line-by-Line Reveal) */}
        <HeroHeading
          name="Mohit Gandhi"
          rolePart1="Computer Science @ VIT"
          rolePart2="& Quantum Research"
        />

        {/* Role, Statement & Staggered CTAs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pt-2">
          <HeroStatement
            statusText="B.Tech CS @ VIT Vellore • Aspiring Quantum Researcher"
            statement="Programming became the tool. Quantum became the destination. Exploring the strange, probabilistic foundations of quantum mechanics while preparing for a lifetime in research."
            primaryCtaText="Explore Quantum Lab"
            secondaryCtaText="View Published Patent"
            primaryTarget="#quantum-lab"
            secondaryTarget="#featured-patent"
          />
        </div>
      </div>

      {/* Editorial Footer & Scroll Affordance */}
      <HeroScrollIndicator />
    </section>
  );
}
