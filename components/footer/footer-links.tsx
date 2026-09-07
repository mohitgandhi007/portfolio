"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { headingScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface FooterLinkItem {
  label: string;
  sublabel: string;
  href: string;
  isExternal?: boolean;
  download?: boolean;
}

const FOOTER_LINKS: FooterLinkItem[] = [
  {
    label: "Email",
    sublabel: "mohit.priyajgandhi2025@gmail.com",
    href: "mailto:mohit.priyajgandhi2025@gmail.com",
    isExternal: false,
  },
  {
    label: "GitHub",
    sublabel: "github.com/mohitgandhi007",
    href: "https://github.com/mohitgandhi007",
    isExternal: true,
  },
  {
    label: "LinkedIn",
    sublabel: "linkedin.com/in/mohit-gandhi-aa8958392",
    href: "https://www.linkedin.com/in/mohit-gandhi-aa8958392/",
    isExternal: true,
  },
  {
    label: "Resume",
    sublabel: "PDF Document (2026)",
    href: "/resume.pdf",
    isExternal: true,
    download: true,
  },
];

export function FooterLinks() {
  const isReducedMotion = useReducedMotion();

  return (
    <div className="pt-12 sm:pt-16 border-t border-white/[0.08]">
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
      >
        {FOOTER_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.isExternal ? "_blank" : undefined}
            rel={link.isExternal ? "noopener noreferrer" : undefined}
            download={link.download ? true : undefined}
            data-cursor="link"
            className="group flex flex-col gap-1 p-3 -m-3 rounded-2xl hover:bg-white/[0.04] transition-colors duration-200"
          >
            <div className="flex items-center gap-1.5 text-white font-medium text-base sm:text-lg">
              <span className="group-hover:text-white transition-colors">
                {link.label}
              </span>
              <ArrowUpRight
                size={14}
                className="text-white/60 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                aria-hidden="true"
              />
            </div>
            <span className="font-mono text-xs text-white/65 group-hover:text-white/90 transition-colors truncate">
              {link.sublabel}
            </span>
          </a>
        ))}
      </motion.div>
    </div>
  );
}
