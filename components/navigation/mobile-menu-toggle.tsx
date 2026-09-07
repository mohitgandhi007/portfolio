"use client";

import React from "react";

interface MobileMenuToggleProps {
  isOpen: boolean;
  onToggle: () => void;
  controlsId?: string;
}

export function MobileMenuToggle({
  isOpen,
  onToggle,
  controlsId = "mobile-navigation-menu",
}: MobileMenuToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls={controlsId}
      aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
      className="md:hidden relative flex items-center justify-center w-8 h-8 rounded-full text-white/80 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 bg-white/[0.04] border border-white/[0.08] transition-colors duration-200"
    >
      <div className="w-3.5 h-3 relative flex flex-col justify-between items-center" aria-hidden="true">
        <span
          className={`w-full h-[1.5px] bg-current rounded-full transition-all duration-300 origin-center ${
            isOpen ? "translate-y-[5.25px] rotate-45" : ""
          }`}
        />
        <span
          className={`w-full h-[1.5px] bg-current rounded-full transition-all duration-200 ${
            isOpen ? "opacity-0 scale-x-0" : "opacity-100"
          }`}
        />
        <span
          className={`w-full h-[1.5px] bg-current rounded-full transition-all duration-300 origin-center ${
            isOpen ? "-translate-y-[5.25px] -rotate-45" : ""
          }`}
        />
      </div>
    </button>
  );
}
