"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EASINGS } from "@/constants/design-tokens";
import { useLenis } from "@/hooks";

interface HeroStatementProps {
  statusText?: string;
  statement: string;
  primaryCtaText?: string;
  secondaryCtaText?: string;
  primaryTarget?: string;
  secondaryTarget?: string;
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: {
    opacity: 0.9,
    y: 8,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: EASINGS.easeOutExpo,
    },
  },
};

const buttonGroupVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.45,
    },
  },
};

const buttonVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: EASINGS.easeOutExpo,
    },
  },
};

export function HeroStatement({
  statusText = "Undergraduate Researcher & Systems Builder",
  statement,
  primaryCtaText = "Explore Quantum Lab",
  secondaryCtaText = "Research Interests",
  primaryTarget = "#quantum-lab",
  secondaryTarget = "#research-interests",
}: HeroStatementProps) {
  const { scrollTo } = useLenis();

  const handleScrollTo = (targetSelector: string) => {
    const el = document.querySelector(targetSelector);
    if (el) {
      scrollTo(el as HTMLElement, { offset: -60, duration: 1.2 });
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6 md:gap-8 max-w-xl"
    >
      {/* Live Status Badge */}
      <motion.div variants={fadeUpVariants} className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-xs font-mono tracking-wide text-white/65 uppercase">
          {statusText}
        </span>
      </motion.div>

      {/* Short Statement Paragraph */}
      <motion.p
        variants={fadeUpVariants}
        className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-white/70 tracking-tight"
      >
        {statement}
      </motion.p>

      {/* Primary & Secondary CTAs */}
      <motion.div
        variants={buttonGroupVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap items-center gap-3.5 pt-2"
      >
        {/* Primary CTA */}
        <motion.button
          variants={buttonVariants}
          type="button"
          onClick={() => handleScrollTo(primaryTarget)}
          className="group relative inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide text-black bg-white hover:bg-white/90 shadow-[0_4px_24px_rgba(255,255,255,0.12)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 active:scale-[0.98]"
        >
          <span>{primaryCtaText}</span>
          <ArrowDown
            size={14}
            className="group-hover:translate-y-0.5 transition-transform duration-200 text-black/70"
            aria-hidden="true"
          />
        </motion.button>

        {/* Secondary CTA */}
        <motion.button
          variants={buttonVariants}
          type="button"
          onClick={() => handleScrollTo(secondaryTarget)}
          className="group relative inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-medium tracking-wide text-white/80 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.25] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 active:scale-[0.98]"
        >
          <span>{secondaryCtaText}</span>
          <ArrowUpRight
            size={14}
            className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
            aria-hidden="true"
          />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
