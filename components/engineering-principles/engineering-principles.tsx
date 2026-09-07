"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";

interface Principle {
  number: string;
  statement: string;
  elaboration: string;
}

const PRINCIPLES: Principle[] = [
  {
    number: "01",
    statement: "Programming is the tool. Understanding nature is the destination.",
    elaboration:
      "Code is not an end in itself. It is the experimental laboratory through which we simulate physical laws, verify mathematical assertions, and test our intuitions against reality.",
  },
  {
    number: "02",
    statement: "Curiosity compounds.",
    elaboration:
      "Deep, self-driven inquiry into foundational physics and mathematics builds enduring leverage. Chasing what genuinely fascinates you will outlast any short-term trend or industry hype.",
  },
  {
    number: "03",
    statement: "Embrace the mystery.",
    elaboration:
      "The weirdness of quantum mechanics—superposition, wavefunctions, and uncertainty—is not a stumbling block. It is an invitation to question classical assumptions and examine how nature truly computes.",
  },
  {
    number: "04",
    statement: "Build to understand.",
    elaboration:
      "What I cannot simulate or derive from first principles, I do not yet understand. Translating formal Hilbert space operators into code exposes every nuance that passive reading hides.",
  },
  {
    number: "05",
    statement: "Intellectual humility is prerequisite.",
    elaboration:
      "Every research paper I open reminds me of how much more there is to learn. Real growth begins with acknowledging the boundaries of one's current knowledge without pretense.",
  },
  {
    number: "06",
    statement: "Measure before concluding.",
    elaboration:
      "Whether analyzing error rates in a post-quantum cryptographic protocol or simulating wave interference, rigorous calculations and repeatable benchmarks must supersede assumptions.",
  },
];

export function EngineeringPrinciples() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="engineering-principles"
      aria-label="Principles & Scientific Heuristics"
      className="relative w-full border-t border-white/[0.08] bg-[#050505] py-28 sm:py-36 md:py-44 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div>
            <motion.div
              variants={headingScrollVariants}
              custom={prefersReduced}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="h-px w-8 bg-white/30" aria-hidden="true" />
              <h2 className="text-xs sm:text-sm font-mono tracking-widest text-white/50 uppercase">
                10 / Personal Heuristics
              </h2>
            </motion.div>
            <motion.p
              variants={headingScrollVariants}
              custom={prefersReduced}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white/95 max-w-2xl"
            >
              Guiding principles: Personal axioms developed through coding, physics study, and research.
            </motion.p>
          </div>

          <motion.p
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-mono text-white/40 max-w-xs md:text-right"
          >
            NOT SLOGANS.
            <br />
            WORKING AXIOMS FOR A LIFETIME IN RESEARCH.
          </motion.p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRINCIPLES.map((p) => (
            <motion.article
              key={p.number}
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative p-8 rounded-2xl bg-white/[0.015] hover:bg-white/[0.035] border border-white/[0.06] hover:border-white/[0.14] transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="font-mono text-xs text-cyan-400/70 block mb-6">
                  AXIOM / {p.number}
                </span>

                <h3 className="font-heading text-xl sm:text-2xl font-medium text-white group-hover:text-white mb-4 tracking-tight">
                  {p.statement}
                </h3>

                <p className="text-sm text-white/65 font-normal leading-relaxed">
                  {p.elaboration}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
