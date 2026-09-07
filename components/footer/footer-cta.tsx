"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import {
  headingScrollVariants,
  paragraphScrollVariants,
} from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const CONTACT_EMAIL = "mohit.priyajgandhi2025@gmail.com";

export function FooterCta() {
  const isReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(CONTACT_EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="flex flex-col gap-12 sm:gap-16 md:gap-20">
      {/* 1. Section Kicker */}
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center gap-3"
      >
        <span className="font-mono text-xs tracking-widest text-white/40 uppercase">
          15 / Synthesis & Contact
        </span>
        <span className="text-white/20">•</span>
        <span className="font-mono text-xs text-white/30 uppercase tracking-widest">
          Research Dialogue
        </span>
      </motion.div>

      {/* 2. Massive Editorial Headline */}
      <div className="flex flex-col gap-8 max-w-5xl">
        <motion.h2
          variants={headingScrollVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold text-white tracking-tight leading-[1.02]"
        >
          <span>Advancing computation. </span>
          <span className="text-white/40 hover:text-white transition-colors duration-500">
            One inquiry at a time.
          </span>
        </motion.h2>

        {/* Supporting Editorial Statement */}
        <motion.p
          variants={paragraphScrollVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-base sm:text-lg md:text-xl text-white/60 font-normal leading-relaxed max-w-2xl"
        >
          Open to research dialogues, graduate laboratory collaborations, quantum algorithm engineering discussions, and foundational systems architecture partnerships.
        </motion.p>
      </div>

      {/* 3. The One Powerful CTA: Interactive Launch Card */}
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative w-full max-w-3xl"
      >
        <div className="group relative overflow-hidden rounded-3xl bg-[#09090c] border border-white/[0.12] hover:border-white/[0.28] p-6 sm:p-8 md:p-10 transition-colors duration-300 shadow-[0_20px_60px_rgba(0,0,0,0.7)]">
          {/* Subtle Hover Radial Sheen */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_left,rgba(255,255,255,0.08)_0%,transparent_65%)]"
          />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] text-white/40 uppercase tracking-wider">
                Direct Communication Channel
              </span>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-cursor="link"
                className="font-mono text-lg sm:text-xl md:text-2xl text-white font-medium hover:text-white/80 transition-colors duration-200 tracking-tight"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              {/* Copy Email Button */}
              <button
                type="button"
                onClick={handleCopyEmail}
                data-cursor="button"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-full text-xs font-mono tracking-wider uppercase text-white/70 hover:text-white bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label={copied ? "Email copied" : "Copy email to clipboard"}
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-white" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} className="text-white/60" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              {/* Primary Send / Launch CTA */}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                data-cursor="button"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-mono font-medium tracking-wider uppercase text-black bg-white hover:bg-white/90 shadow-[0_0_24px_rgba(255,255,255,0.25)] hover:shadow-[0_0_36px_rgba(255,255,255,0.4)] transition-all duration-200"
              >
                <span>Send Message</span>
                <ArrowUpRight size={14} className="text-black" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
