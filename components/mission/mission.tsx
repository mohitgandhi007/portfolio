"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { GraduationCap, Compass, BookOpen } from "lucide-react";

export function CurrentMission() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="mission"
      aria-label="Current Mission"
      className="relative w-full border-t border-white/[0.08] bg-[#050505] py-28 sm:py-36 md:py-44 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Kicker */}
        <motion.div
          variants={headingScrollVariants}
          custom={prefersReduced}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex items-center gap-3 mb-10 sm:mb-14"
        >
          <span className="h-px w-8 bg-white/30" aria-hidden="true" />
          <h2 className="text-xs sm:text-sm font-mono tracking-widest text-white/50 uppercase">
            01 / Current Mission
          </h2>
        </motion.div>

        {/* Large Editorial Typography */}
        <motion.div
          variants={headingScrollVariants}
          custom={prefersReduced}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="max-w-4xl"
        >
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.18] tracking-tight text-white/95">
            Building a rigorous Computer Science foundation at{" "}
            <span className="text-white font-medium underline decoration-white/25 underline-offset-8">
              VIT Vellore
            </span>
            , while dedicating my curiosity to exploring{" "}
            <span className="text-cyan-300 font-medium">
              Quantum Computing
            </span>{" "}
            and preparing for a lifetime in research.
          </p>
        </motion.div>

        {/* Supporting Tri-Column Narrative */}
        <div className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 border-t border-white/[0.06] pt-12">
          {/* Column 1: The Pivot */}
          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3 text-white/40">
                <Compass size={15} />
                <span className="text-xs font-mono uppercase tracking-wider">
                  The Pivot
                </span>
              </div>
              <p className="text-base text-white/70 font-normal leading-relaxed">
                I started programming because I genuinely enjoyed coding. But while studying Computer Science, I discovered Quantum Computing—and it completely changed my trajectory. Programming became the tool. Quantum became the destination.
              </p>
            </div>
          </motion.div>

          {/* Column 2: The Fascination */}
          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3 text-white/40">
                <BookOpen size={15} />
                <span className="text-xs font-mono uppercase tracking-wider">
                  What Draws Me
                </span>
              </div>
              <p className="text-base text-white/70 font-normal leading-relaxed">
                I am not drawn to quantum because it sounds futuristic. I am drawn to its profound weirdness—superposition, wavefunctions, measurement, quantum states, and the fundamental uncertainty of nature. Every paper humbles me with how much more there is to understand.
              </p>
            </div>
          </motion.div>

          {/* Column 3: Long-Term Goal */}
          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="md:col-span-4 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 mb-3 text-white/40">
                <GraduationCap size={15} />
                <span className="text-xs font-mono uppercase tracking-wider">
                  Academic Horizon
                </span>
              </div>
              <p className="text-base text-white/70 font-normal leading-relaxed mb-4">
                My aspiration is not to become a typical software developer. I want to spend my life doing research: complete my B.Tech at VIT Vellore, pursue an MSc in Physics (Quantum specialization) abroad, continue into a PhD, and contribute to the growth of quantum computation.
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-white/40">
              <span>Institution: VIT Vellore</span>
              <span>Degree: B.Tech CS</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
