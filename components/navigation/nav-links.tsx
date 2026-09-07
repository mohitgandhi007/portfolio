"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLenis } from "@/hooks";

export const NAV_ITEMS = [
  { label: "Mission", href: "#mission" },
  { label: "Research", href: "#research-interests" },
  { label: "Patent", href: "#featured-patent" },
  { label: "Quantum Lab", href: "#quantum-lab" },
  { label: "Reading", href: "#current-reading" },
  { label: "Exploring", href: "#current-research" },
  { label: "Engineering", href: "#projects" },
  { label: "Journey", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

interface NavLinksProps {
  onItemClick?: () => void;
  className?: string;
  isMobile?: boolean;
}

export function NavLinks({
  onItemClick,
  className = "",
  isMobile = false,
}: NavLinksProps) {
  const { scrollTo } = useLenis();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onItemClick?.();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      scrollTo(targetElement as HTMLElement, { offset: -80, duration: 1.15 });
    }
  };

  return (
    <ul
      className={`flex ${isMobile ? "flex-col gap-4" : "items-center gap-1"} ${className}`}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {NAV_ITEMS.map((item, index) => {
        const isHovered = hoveredIndex === index;
        return (
          <li key={item.label} className="relative">
            <a
              href={item.href}
              onClick={(e) => handleClick(e, item.href)}
              onMouseEnter={() => setHoveredIndex(index)}
              className={`relative z-10 block px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full ${
                isHovered ? "text-white" : "text-white/60"
              }`}
            >
              {item.label}
            </a>

            {!isMobile && isHovered && (
              <motion.div
                layoutId="nav-hover-pill"
                className="absolute inset-0 z-0 rounded-full bg-white/[0.06]"
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 30,
                }}
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
