"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { useLenis } from "@/hooks";
import { EASINGS } from "@/constants/design-tokens";
import { NAV_ITEMS } from "./nav-links";
import { ResumeButton } from "./resume-button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  id?: string;
}

const menuVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    scale: 0.98,
    transition: {
      duration: 0.25,
      ease: EASINGS.easeOutExpo,
    },
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: EASINGS.easeOutExpo,
      staggerChildren: 0.05,
      delayChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: EASINGS.easeOutExpo,
    },
  },
};

export function MobileMenu({
  isOpen,
  onClose,
  id = "mobile-navigation-menu",
}: MobileMenuProps) {
  const { lenis, scrollTo } = useLenis();

  // Scroll lock & Escape key handling
  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        lenis?.start();
      };
    } else {
      lenis?.start();
    }
  }, [isOpen, lenis, onClose]);

  const handleLinkClick = (href: string) => {
    onClose();
    const target = document.querySelector(href);
    if (target) {
      scrollTo(target as HTMLElement, { offset: -80, duration: 1.15 });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id={id}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={menuVariants}
          className="fixed inset-x-4 top-20 z-header md:hidden pointer-events-auto origin-top"
        >
          <div className="relative overflow-hidden rounded-2xl bg-[#0a0a0c]/85 backdrop-blur-2xl border border-white/[0.1] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)]">
            <nav aria-label="Mobile navigation links">
              <ul className="flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                  <motion.li key={item.label} variants={itemVariants}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(item.href);
                      }}
                      className="block px-3 py-2 text-sm font-medium tracking-wide text-white/70 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <motion.div
                variants={itemVariants}
                className="mt-6 pt-5 border-t border-white/[0.08] flex items-center justify-between"
              >
                <span className="text-xs text-white/40 font-mono">Quick Access</span>
                <ResumeButton onClick={onClose} />
              </motion.div>
            </nav>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
