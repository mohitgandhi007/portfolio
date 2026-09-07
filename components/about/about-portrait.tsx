"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { imageScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function AboutPortrait() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isReducedMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      className="w-full lg:sticky lg:top-28 xl:top-32 flex flex-col gap-4"
    >
      {/* Frame with subtle architectural aspect ratio */}
      <motion.div
        variants={imageScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl bg-surface-1 border border-white/[0.08] shadow-[0_24px_50px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] will-change-transform"
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/portrait.jpg"
            alt="Portrait of Mohit Gandhi, Computer Science Undergraduate at VIT Vellore and Aspiring Quantum Researcher"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 500px"
            className="object-cover object-center filter contrast-[1.03] brightness-[0.99]"
            loading="lazy"
            decoding="async"
            quality={80}
          />
        </div>

        {/* Soft edge darkening overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80"
        />

        {/* Bottom corner micro-badge */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <span className="font-mono text-[10px] uppercase tracking-widest text-white/70 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            Portrait / Mohit Gandhi
          </span>
          <span className="font-mono text-[10px] text-white/50 bg-black/50 backdrop-blur-md px-2 py-1 rounded-full border border-white/10">
            VIT Vellore
          </span>
        </div>
      </motion.div>

      {/* Editorial Plate Information */}
      <div className="flex items-center justify-between px-1 text-[11px] font-mono tracking-wider text-white/65 uppercase">
        <span>Computational Inquiry</span>
        <span>VIT Vellore, India</span>
      </div>
    </div>
  );
}
