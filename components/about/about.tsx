"use client";

import React from "react";
import { AboutPortrait } from "./about-portrait";
import { AboutNarrative } from "./about-narrative";
import { AboutTimeline } from "./about-timeline";

/**
 * Editorial Magazine About Section
 *
 * Requirements:
 * - Editorial magazine split-screen layout
 * - Large architectural portrait that slowly scales as user scrolls
 * - Sequential biography reveals
 * - Short philosophy pull quote
 * - Vertical animated career timeline
 * - Nothing animates twice (once-only triggers)
 * - Highly readable typography and generous whitespace
 */
export function About() {
  return (
    <section
      id="about"
      aria-label="About Mohit Gandhi"
      className="relative w-full py-28 sm:py-36 md:py-44 px-6 sm:px-10 md:px-16 lg:px-20 overflow-visible"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-16 xl:gap-24 items-start">
        {/* Left Column: Sticky Large Portrait Frame */}
        <div className="lg:col-span-5 w-full">
          <AboutPortrait />
        </div>

        {/* Right Column: Editorial Narrative & Career Timeline */}
        <div className="lg:col-span-7 w-full flex flex-col gap-20 sm:gap-24">
          {/* Biography & Philosophy */}
          <AboutNarrative />

          {/* Career Milestones */}
          <AboutTimeline />
        </div>
      </div>
    </section>
  );
}
