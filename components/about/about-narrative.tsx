"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  headingScrollVariants,
  paragraphScrollVariants,
} from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function AboutNarrative() {
  const isReducedMotion = useReducedMotion();

  return (
    <div className="flex flex-col gap-12 sm:gap-14 md:gap-16">
      {/* Section Kicker & Index */}
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="flex items-center gap-4 pb-4 border-b border-white/[0.08]"
      >
        <h2 className="font-mono text-xs tracking-widest text-white/50 uppercase">
          05 / The Honest Story
        </h2>
      </motion.div>

      {/* Philosophy Pull Quote */}
      <motion.div
        variants={headingScrollVariants}
        custom={isReducedMotion}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="relative pl-6 border-l-2 border-cyan-400/40"
      >
        <blockquote className="font-heading text-2xl sm:text-3xl md:text-4xl font-normal leading-tight text-white tracking-tight">
          &ldquo;Programming became the tool. Quantum became the destination. The weirdness of quantum mechanics is not a roadblock—it is an invitation to understand reality.&rdquo;
        </blockquote>
      </motion.div>

      {/* Authentic Biography Paragraphs */}
      <div className="flex flex-col gap-8 text-base sm:text-lg font-normal leading-relaxed text-white/75">
        <motion.p
          variants={paragraphScrollVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          My name is Mohit Gandhi. I am currently a Computer Science undergraduate at <strong className="text-white font-medium">VIT Vellore</strong>. I started programming because I genuinely loved the pure joy of coding—turning ideas into running logic. But while studying Computer Science, I stumbled across Quantum Computing, and that encounter completely redirected my life.
        </motion.p>

        <motion.p
          variants={paragraphScrollVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          Today, my greatest curiosity is no longer web development or frameworks. It is quantum physics. I spend my free hours reading research papers, watching lecture series from Caltech and MIT, deriving mathematical formalisms, and building simulations to visualize how quantum states evolve. What attracts me isn&apos;t hype—it is the profound, counterintuitive nature of physical reality: superposition, wavefunctions, the measurement problem, and the mystery of quantum states.
        </motion.p>

        <motion.p
          variants={paragraphScrollVariants}
          custom={isReducedMotion}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          I do not want to follow the path of a typical software engineer. I want to become a researcher. My roadmap is clear and grounded: complete my B.Tech at VIT Vellore, pursue an MSc in Physics with a specialization related to Quantum at a reputed international university, continue into a PhD, and dedicate my life to expanding our understanding of quantum computation.
        </motion.p>
      </div>
    </div>
  );
}
