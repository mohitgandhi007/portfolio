"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { useLenis } from "@/hooks";

export function FooterBottom() {
  const { scrollTo } = useLenis();

  const handleBackToTop = () => {
    scrollTo(0, { duration: 1.4 });
  };

  return (
    <div className="pt-10 sm:pt-12 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-6 text-[11px] sm:text-xs font-mono text-white/65 uppercase tracking-wider">
      {/* Live Availability Status */}
      <div className="flex items-center gap-2.5">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span>New Delhi, IN • UTC+5:30 • All Systems Nominal</span>
      </div>

      {/* Copyright Statement */}
      <div>
        <span>© {new Date().getFullYear()} Mohit Gandhi. Crafted with Next.js 15 & GSAP.</span>
      </div>

      {/* Smooth Back to Top Affordance */}
      <button
        type="button"
        onClick={handleBackToTop}
        data-cursor="button"
        className="group inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white/40 py-1 px-2 rounded-full"
        aria-label="Back to top"
      >
        <span>Back to Top</span>
        <ArrowUp
          size={12}
          className="text-white/60 group-hover:text-white group-hover:-translate-y-0.5 transition-all duration-200"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
