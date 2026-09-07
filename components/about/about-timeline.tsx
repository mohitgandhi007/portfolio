"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import {
  headingScrollVariants,
  timelineLineGrowVariants,
  timelineItemVariants,
} from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface TimelineItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

const TIMELINE_DATA: TimelineItem[] = [
  {
    period: "The Horizon",
    role: "MSc in Physics (Quantum) & PhD",
    company: "Future Academic Goal",
    description:
      "Planning to pursue an MSc in Physics with a Quantum specialization abroad, continue into a PhD, and spend my life as a full-time researcher contributing to quantum computing.",
  },
  {
    period: "2025 — Present",
    role: "Quantum Research & Self-Study",
    company: "Independent & Collaborative",
    description:
      "Dedicating all free time to quantum physics: studying Caltech/MIT lecture series, reading quantum research papers, building simulations, and exploring quantum algorithms and post-quantum cryptography.",
  },
  {
    period: "Patent Filing",
    role: "Published Indian Patent Application 202641085228",
    company: "Collaborative Research",
    description:
      "Contributed to research ideation, algorithm discussions, and simulations for a quantum-resistant authentication and key agreement protocol (Kyber KEM + AEGIS) for 6G IoT architectures.",
  },
  {
    period: "The Pivot",
    role: "Discovering Quantum Computing",
    company: "A Turning Point",
    description:
      "Encountered quantum computing while studying computer science. Realized that programming is the operational tool and quantum is the destination. Shifted focus from web frameworks to quantum information.",
  },
  {
    period: "2025 — Present",
    role: "Enrolled in B.Tech Computer Science",
    company: "VIT Vellore",
    description:
      "Joined Vellore Institute of Technology in 2025. Built core foundations in linear algebra, discrete mathematics, data structures, and computer systems architecture—the essential groundwork that came before discovering quantum computing.",
  },
  {
    period: "The Origin",
    role: "Discovering the Joy of Code",
    company: "Self-Initiated Curiosity",
    description:
      "Started programming simply because I loved to code. Discovered the satisfaction of building logic from scratch, which ignited my passion for deeper computational theory.",
  },
];

export function AboutTimeline() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isReducedMotion = useReducedMotion();

  return (
    <div ref={containerRef} className="flex flex-col gap-10 pt-8">
      {/* Timeline Section Header */}
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center gap-4 pb-4 border-b border-white/[0.08]"
      >
        <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase">
          06 / The Authentic Journey
        </h2>
      </motion.div>

      {/* Timeline Track & Milestones */}
      <div className="relative pl-6 sm:pl-8 flex flex-col gap-12">
        {/* Background Guide Line */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-2 bottom-2 w-[1px] bg-white/[0.08]"
        />

        {/* Animated Progress Line */}
        <motion.div
          aria-hidden="true"
          variants={timelineLineGrowVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="absolute left-0 top-2 bottom-2 w-[1.5px] bg-gradient-to-b from-cyan-400 via-white/40 to-transparent origin-top"
        />

        {/* Milestones */}
        {TIMELINE_DATA.map((item) => (
          <motion.article
            key={item.role}
            variants={timelineItemVariants}
            custom={isReducedMotion}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.35 }}
            className="relative flex flex-col gap-2 group"
          >
            {/* Milestone Node Anchor */}
            <div
              aria-hidden="true"
              className="absolute -left-[30px] sm:-left-[38px] top-1 h-3 w-3 rounded-full bg-[#050505] border border-white/30 group-hover:border-cyan-400 transition-colors duration-200 flex items-center justify-center"
            >
              <div className="h-1 w-1 rounded-full bg-white/60 group-hover:bg-cyan-400" />
            </div>

            {/* Period & Category */}
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="font-mono text-xs text-cyan-400/80 uppercase tracking-wider">
                {item.period}
              </span>
              <span className="text-white/20 text-xs">•</span>
              <span className="font-medium text-xs text-white/50">
                {item.company}
              </span>
            </div>

            {/* Role Title */}
            <h3 className="font-heading text-lg sm:text-xl font-medium text-white tracking-tight">
              {item.role}
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed text-white/65 max-w-lg">
              {item.description}
            </p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
