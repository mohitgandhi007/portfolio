"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useScrollDirection } from "@/hooks";
import { EASINGS } from "@/constants/design-tokens";
import { NavLogo } from "./nav-logo";
import { NavLinks } from "./nav-links";
import { ResumeButton } from "./resume-button";
import { MobileMenuToggle } from "./mobile-menu-toggle";
import { MobileMenu } from "./mobile-menu";

/**
 * Apple-Quality Floating Navigation Bar
 * - Hidden initially at top of page (scrollY < 100)
 * - Fades in past hero scroll
 * - Slides upward & disappears on scroll down
 * - Returns smoothly on scroll up
 * - Subtle glassmorphic pill with luxurious padding
 * - Full accessibility compliance
 */
export function Navbar() {
  const { isVisible, isPastThreshold } = useScrollDirection({
    threshold: 100,
    deltaThreshold: 6,
  });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // If mobile menu is open, force navbar to remain visible
  const shouldShow = isMobileMenuOpen || (isPastThreshold && isVisible);

  return (
    <>
      <motion.header
        role="banner"
        initial={{ y: -40, opacity: 0 }}
        animate={
          shouldShow
            ? { y: 0, opacity: 1, pointerEvents: "auto" }
            : { y: -40, opacity: 0, pointerEvents: "none" }
        }
        transition={{
          duration: 0.35,
          ease: EASINGS.easeOutExpo,
        }}
        className="fixed top-4 md:top-6 inset-x-0 z-header flex justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Main Navigation"
          className="pointer-events-auto relative flex items-center justify-between gap-6 md:gap-8 px-5 py-2.5 md:px-7 md:py-2.5 rounded-full bg-[#0a0a0c]/65 backdrop-blur-xl border border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.36),inset_0_1px_0_rgba(255,255,255,0.08)] transition-shadow duration-300"
        >
          {/* Logo */}
          <NavLogo />

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center">
            <NavLinks />
          </div>

          {/* Actions: Resume (Desktop) & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <ResumeButton />
            </div>

            <MobileMenuToggle
              isOpen={isMobileMenuOpen}
              onToggle={() => setIsMobileMenuOpen((prev) => !prev)}
            />
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
