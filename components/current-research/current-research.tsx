"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Clock } from "lucide-react";

interface ResearchVector {
  topic: string;
  focusArea: string;
  status: "Active Reading" | "Derivation" | "Code Simulation" | "Exploratory";
  summary: string;
  source: string;
}

const CURRENT_VECTORS: ResearchVector[] = [
  {
    topic: "Lattice Hardness & Module-LWE in Post-Quantum Security",
    focusArea: "Post-Quantum Cryptography",
    status: "Active Reading",
    summary: "Studying the mathematical hardness of the Learning With Errors problem over polynomial rings, building upon the theoretical foundations from our patent application.",
    source: "NIST FIPS 203 & Research Papers",
  },
  {
    topic: "Quantum State Superposition & Relative Phase Geometry",
    focusArea: "Quantum Information Theory",
    status: "Code Simulation",
    summary: "Developing interactive 3D simulations of the Bloch sphere to visualize how unitary rotations (Pauli matrices, Hadamard) manipulate probability amplitudes and relative phase.",
    source: "Nielsen & Chuang Chapter 4",
  },
  {
    topic: "Hamiltonian Simulation & Trotter-Suzuki Approximations",
    focusArea: "Quantum Simulation",
    status: "Derivation",
    summary: "Working through the mathematical derivation of Trotter error bounds when simulating non-commuting terms in physical Hamiltonians.",
    source: "Caltech Ph219 Lecture Notes",
  },
  {
    topic: "The Measurement Problem & Wavefunction Collapse",
    focusArea: "Foundations of Quantum Mechanics",
    status: "Exploratory",
    summary: "Pondering the philosophical and physical boundary between unitary Schrödinger evolution and non-unitary projective measurement (Born rule).",
    source: "Griffiths Quantum Mechanics & Feynman",
  },
  {
    topic: "Qiskit Circuit Construction & Entangled State Modeling",
    focusArea: "Quantum Programming",
    status: "Code Simulation",
    summary: "Writing Python and Qiskit scripts to construct Bell states, simulate noisy quantum channels, and test phase estimation circuits on simulator backends.",
    source: "IBM Quantum Labs & Autonomous Code",
  },
  {
    topic: "Quantum Sensing & Environmental Decoherence Limits",
    focusArea: "Quantum Sensing",
    status: "Active Reading",
    summary: "Investigating how environmental noise couples to quantum states and why Ramsey interferometry provides ultra-precise physical measurements.",
    source: "Quantum Metrology Literature",
  },
];

export function CurrentResearch() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="current-research"
      aria-label="Currently Exploring"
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
              <span className="h-px w-8 bg-cyan-400" aria-hidden="true" />
              <h2 className="text-xs sm:text-sm font-mono tracking-widest text-cyan-400 uppercase">
                08 / Currently Exploring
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
              Current inquiries: What I am studying, deriving, and simulating right now.
            </motion.p>
          </div>

          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-2 text-xs font-mono text-emerald-400"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>ACTIVE SELF-STUDY & DERIVATIONS</span>
          </motion.div>
        </div>

        {/* Vectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CURRENT_VECTORS.map((v) => (
            <motion.article
              key={v.topic}
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="group relative rounded-xl p-6 sm:p-7 bg-white/[0.015] hover:bg-white/[0.035] border border-white/[0.06] hover:border-white/[0.14] transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-cyan-300/80">
                    {v.focusArea}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-white/10 text-white/60 bg-white/[0.03]">
                    {v.status}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-medium text-white/95 group-hover:text-white transition-colors mb-2.5">
                  {v.topic}
                </h3>

                <p className="text-sm text-white/65 leading-relaxed font-normal">
                  {v.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-white/40">
                <span className="flex items-center gap-1.5">
                  <Clock size={12} />
                  <span>Source: {v.source}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
