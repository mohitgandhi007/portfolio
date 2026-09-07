"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { EASINGS } from "@/constants/design-tokens";
import { useLenis } from "@/hooks";

const indicatorVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 1.5,
      ease: EASINGS.easeOutExpo,
    },
  },
};

export function HeroScrollIndicator() {
  const { scrollTo } = useLenis();

  const handleScrollPrompt = () => {
    scrollTo(window.innerHeight * 0.85, { duration: 1.2 });
  };

  return (
    <motion.div
      variants={indicatorVariants}
      initial="hidden"
      animate="visible"
      className="w-full flex items-center justify-between pt-6 border-t border-white/[0.08] text-white/65 font-mono text-[11px] tracking-wider uppercase select-none"
    >
      <div className="flex items-center gap-4">
        <span>Portfolio 2026</span>
        <span className="hidden sm:inline text-white/30">•</span>
        <span className="hidden sm:inline text-white/60">New Delhi / UTC+5:30</span>
      </div>

      <button
        type="button"
        onClick={handleScrollPrompt}
        className="group flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 rounded px-1.5 py-0.5"
        aria-label="Scroll to explore work"
      >
        <span>Scroll to explore</span>
        <div className="w-1.5 h-3.5 border border-white/30 group-hover:border-white/60 rounded-full flex justify-center p-0.5 transition-colors duration-200">
          <motion.div
            animate={{
              y: [0, 4, 0],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-0.5 h-1 bg-white/70 rounded-full"
          />
        </div>
      </button>
    </motion.div>
  );
}
