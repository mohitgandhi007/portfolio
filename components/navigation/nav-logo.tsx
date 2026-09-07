"use client";

import React from "react";
import { useLenis } from "@/hooks";

export function NavLogo() {
  const { scrollTo } = useLenis();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollTo(0, { duration: 1.2 });
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      aria-label="Scroll to top"
      className="group relative flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full px-2 py-1 -ml-2 transition-opacity duration-200"
    >
      <span className="font-heading font-bold text-sm tracking-tight text-white/90 group-hover:text-white transition-colors duration-200">
        Portfolio
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-white/40 group-hover:bg-white transition-colors duration-200" />
    </a>
  );
}
