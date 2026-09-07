"use client";

import React from "react";
import { FooterAmbient } from "./footer-ambient";
import { FooterCta } from "./footer-cta";
import { FooterLinks } from "./footer-links";
import { FooterBottom } from "./footer-bottom";

/**
 * Editorial Footer Section
 *
 * Requirements:
 * - Minimal, large typography, dark (#050505)
 * - One powerful CTA
 * - Email, GitHub, LinkedIn, Resume
 * - Very subtle animated background
 * - Emerges naturally from scroll
 * - Evokes a satisfying, definitive conclusion
 */
export function Footer() {
  return (
    <footer
      id="contact"
      role="contentinfo"
      aria-label="Footer and Contact Information"
      className="relative w-full overflow-hidden bg-[#050505] border-t border-white/[0.08] pt-24 sm:pt-32 md:pt-40 pb-12 sm:pb-16 px-6 sm:px-10 md:px-16 lg:px-20"
    >
      {/* Subtle Animated Breathing Background Glow */}
      <FooterAmbient />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 sm:gap-20 md:gap-24">
        {/* Primary CTA & Massive Typography */}
        <FooterCta />

        {/* Essential Navigation & Profiles */}
        <FooterLinks />

        {/* Closing Colophon & Back to Top */}
        <FooterBottom />
      </div>
    </footer>
  );
}
