"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface ResumeButtonProps {
  className?: string;
  onClick?: () => void;
}

export function ResumeButton({ className = "", onClick }: ResumeButtonProps) {
  return (
    <a
      href="/resume.pdf"
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`group relative inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-medium tracking-wide rounded-full text-white/90 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.12] hover:border-white/[0.24] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 shadow-[0_1px_2px_rgba(0,0,0,0.2)] ${className}`}
    >
      <span>Resume</span>
      <ArrowUpRight
        size={13}
        className="text-white/50 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
        aria-hidden="true"
      />
    </a>
  );
}
