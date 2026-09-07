"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Atom, Compass, Activity, Shield, Binary, ChevronRight } from "lucide-react";

interface ResearchField {
  id: string;
  code: string;
  title: string;
  icon: React.ElementType;
  coreQuestion: string;
  exploration: string;
  learningVectors: string[];
}

const RESEARCH_FIELDS: ResearchField[] = [
  {
    id: "quantum-computing",
    code: "AREA / 01",
    title: "Quantum Computing & Information",
    icon: Atom,
    coreQuestion: "What fundamentally distinguishes information encoded in quantum superposition and entanglement from classical bits?",
    exploration: "I am actively exploring the mathematical foundations of quantum information—density operators, unitary matrices, state fidelity, and the measurement problem. Every concept challenges classical intuition and reveals how rich quantum state space truly is.",
    learningVectors: ["Superposition & Hilbert Spaces", "State Vector Dynamics", "The Measurement Problem", "Entanglement Entropy"],
  },
  {
    id: "quantum-simulation",
    code: "AREA / 02",
    title: "Quantum Simulation",
    icon: Activity,
    coreQuestion: "How can we use quantum mechanics to simulate quantum mechanics when classical computers face exponential state explosions?",
    exploration: "Feynman's original proposition fascinates me. I spend time learning Hamiltonian simulation methods, Trotter-Suzuki decompositions, and simulating small spin chains and molecular energy levels on classical computers to understand their physical behavior.",
    learningVectors: ["Hamiltonian Evolution", "Trotter-Suzuki Decompositions", "VQE for Molecular Energy", "State Vector Simulators"],
  },
  {
    id: "quantum-sensing",
    code: "AREA / 03",
    title: "Quantum Sensing & Metrology",
    icon: Compass,
    coreQuestion: "How do quantum coherence and non-classical states enable measurement sensitivities beyond classical shot-noise limits?",
    exploration: "Learning how quantum states can be utilized as ultra-precise physical probes. Exploring concepts in Ramsey interferometry, phase estimation sensitivity, and how environmental decoherence sets the boundary on quantum sensor precision.",
    learningVectors: ["Heisenberg Limit vs Standard Quantum Limit", "Phase Sensitivity", "Decoherence Channels", "Interferometric Probing"],
  },
  {
    id: "post-quantum-crypto",
    code: "AREA / 04",
    title: "Post-Quantum Cryptography",
    icon: Shield,
    coreQuestion: "How can cryptographic protocols remain secure against both quantum adversaries and resource-constrained edge devices?",
    exploration: "Directly connected to my collaborative patent work. I explore lattice-based cryptography, specifically Module-LWE (Learning With Errors) schemes like CRYSTALS-Kyber (ML-KEM), and integrating them with authenticated encryption (AEGIS) for resource-constrained 6G and IoT networks.",
    learningVectors: ["Lattice-Based Cryptography (ML-KEM)", "Kyber Key Encapsulation", "AEGIS Authenticated Encryption", "6G IoT Security Architectures"],
  },
  {
    id: "quantum-algorithms",
    code: "AREA / 05",
    title: "Quantum Algorithms",
    icon: Binary,
    coreQuestion: "Where does genuine quantum algorithmic advantage arise, and what are its rigorous theoretical limits?",
    exploration: "Working through the mathematical proofs of foundational quantum algorithms—Deutsch-Jozsa, Shor's factoring, and Grover's search. Also studying near-term variational algorithms (QAOA, VQE) while learning about their practical hurdles like barren plateaus.",
    learningVectors: ["Grover's Amplitude Amplification", "Quantum Fourier Transform & Phase Estimation", "Variational Quantum Algorithms", "Barren Plateau Phenomena"],
  },
];

export function ResearchInterests() {
  const prefersReduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(RESEARCH_FIELDS[0].id);

  const activeField = RESEARCH_FIELDS.find((f) => f.id === selectedId) || RESEARCH_FIELDS[0];
  const ActiveIcon = activeField.icon;

  return (
    <section
      id="research-interests"
      aria-label="Research Interests"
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
                02 / Research Interests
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
              Areas I am actively exploring. Not as an expert, but as a student fascinated by what remains to be understood.
            </motion.p>
          </div>

          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex items-center gap-3 text-xs font-mono text-cyan-400"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>5 ACTIVE EXPLORATION DOMAINS</span>
          </motion.div>
        </div>

        {/* Dual Pane View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Topic List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {RESEARCH_FIELDS.map((field) => {
              const isSelected = field.id === selectedId;
              const Icon = field.icon;
              return (
                <button
                  key={field.id}
                  type="button"
                  onClick={() => setSelectedId(field.id)}
                  className={`group w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                    isSelected
                      ? "bg-white/[0.06] border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.03)]"
                      : "bg-white/[0.015] border-white/[0.06] hover:bg-white/[0.035] hover:border-white/[0.14]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isSelected
                          ? "border-cyan-500/40 bg-cyan-500/10 text-cyan-300"
                          : "border-white/10 bg-white/[0.03] text-white/60 group-hover:text-white"
                      }`}
                    >
                      <Icon size={16} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono tracking-wider text-white/40 uppercase">
                        {field.code}
                      </span>
                      <span
                        className={`block text-sm sm:text-base font-heading font-medium truncate ${
                          isSelected ? "text-white" : "text-white/70 group-hover:text-white/90"
                        }`}
                      >
                        {field.title}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    size={14}
                    className={`shrink-0 transition-transform ${
                      isSelected ? "text-cyan-400 translate-x-1" : "text-white/20 group-hover:text-white/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep Exploratory Dossier */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeField.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl border border-white/[0.12] bg-white/[0.025] p-8 sm:p-10 backdrop-blur-md flex flex-col gap-8 shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
              >
                {/* Dossier Header */}
                <div className="flex items-center justify-between pb-6 border-b border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
                      <ActiveIcon size={20} />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono tracking-widest text-cyan-400 uppercase">
                        {activeField.code}
                      </span>
                      <h3 className="font-heading text-xl sm:text-2xl font-semibold text-white">
                        {activeField.title}
                      </h3>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-white/60">
                    ACTIVE INQUIRY
                  </span>
                </div>

                {/* Core Question */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-2.5">
                    Central Question
                  </h4>
                  <p className="font-heading text-lg sm:text-xl font-normal leading-snug text-white/95">
                    &ldquo;{activeField.coreQuestion}&rdquo;
                  </p>
                </div>

                {/* Exploration Narrative */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-2.5">
                    What I Am Learning
                  </h4>
                  <p className="text-sm sm:text-base text-white/70 font-normal leading-relaxed">
                    {activeField.exploration}
                  </p>
                </div>

                {/* Active Learning Vectors */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-white/40 mb-3">
                    Key Topics Under Study
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {activeField.learningVectors.map((vec) => (
                      <span
                        key={vec}
                        className="text-xs font-mono px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/[0.08] text-white/80"
                      >
                        {vec}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
