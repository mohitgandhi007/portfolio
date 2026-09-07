"use client";

import React from "react";
import { motion, type Variants } from "framer-motion";
import { EASINGS } from "@/constants/design-tokens";

interface HeroHeadingProps {
  name: string;
  rolePart1: string;
  rolePart2: string;
}

const lineContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const lineMaskVariants: Variants = {
  hidden: {
    y: "110%",
    opacity: 0.01,
    rotateX: 8,
  },
  visible: {
    y: "0%",
    opacity: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: EASINGS.easeOutExpo,
    },
  },
};

export function HeroHeading({
  name,
  rolePart1,
  rolePart2,
}: HeroHeadingProps) {
  const lines = [name, rolePart1, rolePart2];

  return (
    <motion.h1
      variants={lineContainerVariants}
      initial="hidden"
      animate="visible"
      className="font-heading font-extrabold tracking-[-0.04em] text-white select-none"
      style={{ perspective: "1000px" }}
    >
      {lines.map((line, index) => (
        <div
          key={line}
          className="overflow-hidden py-1 -my-1"
          aria-hidden={index > 0 ? "true" : undefined}
        >
          <motion.span
            variants={lineMaskVariants}
            className={`block text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] xl:text-[8.5rem] leading-[0.88] ${
              index === 0
                ? "text-white"
                : index === 1
                ? "text-white/85"
                : "text-white/55 font-normal italic"
            }`}
          >
            {line}
          </motion.span>
        </div>
      ))}
      <span className="sr-only">
        {name} — {rolePart1} {rolePart2}
      </span>
    </motion.h1>
  );
}
