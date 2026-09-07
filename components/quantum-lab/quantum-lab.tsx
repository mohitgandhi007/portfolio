"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { BlochSphereCanvas } from "./bloch-sphere-canvas";

type LabCategory = "all" | "simulations" | "notes" | "papers" | "journal";

interface LabItem {
  id: string;
  category: LabCategory;
  categoryLabel: string;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  takeaway: string;
}

const LAB_ITEMS: LabItem[] = [
  {
    id: "bloch-sphere-note",
    category: "simulations",
    categoryLabel: "3D Quantum State Simulation",
    date: "Current Focus",
    title: "Visualizing Qubit Superposition & Phase on the Bloch Sphere",
    subtitle: "State vector |ψ⟩ = cos(θ/2)|0⟩ + e^(iφ)sin(θ/2)|1⟩",
    description: "Built an interactive 3D simulation to build spatial intuition for how unitary operators (Pauli-X, Pauli-Z, Hadamard) rotate probability amplitudes and relative phase across the spherical surface.",
    tags: ["Bloch Sphere", "Superposition", "Unitary Gates", "Phase"],
    takeaway: "Phase φ is physically unmeasurable until converted to amplitude via interference.",
  },
  {
    id: "measurement-problem",
    category: "notes",
    categoryLabel: "Research Note",
    date: "Reading Griffiths & Preskill",
    title: "The Measurement Problem & Born Rule Probability",
    subtitle: "Why does unitary evolution stop when observation occurs?",
    description: "Notes exploring the tension between continuous, deterministic Schrödinger wavefunction evolution and discontinuous, probabilistic state collapse upon measurement. Reading different interpretations (Copenhagen vs Many-Worlds vs Decoherence).",
    tags: ["Measurement", "Born Rule", "Wavefunction Collapse", "Philosophy"],
    takeaway: "Decoherence explains the loss of phase coherence, but the ontological nature of collapse remains one of physics' greatest open puzzles.",
  },
  {
    id: "kyber-kem-review",
    category: "papers",
    categoryLabel: "Paper Review",
    date: "Patent Background",
    title: "NIST FIPS 203: Module-LWE Key Encapsulation (CRYSTALS-Kyber)",
    subtitle: "Lattice-based hardness under the Learning With Errors problem",
    description: "Detailed breakdown of the Module-LWE hardness assumption underpinning Kyber/ML-KEM. How short noise vectors in polynomial rings resist both classical algorithms and quantum period-finding (Shor's algorithm).",
    tags: ["Post-Quantum", "Kyber", "Lattice Cryptography", "NIST"],
    takeaway: "Lattices lack the algebraic period structure that allows Shor's algorithm to factor integers in polynomial time.",
  },
  {
    id: "deutsch-1989-notes",
    category: "papers",
    categoryLabel: "Paper Review",
    date: "Foundational Study",
    title: "David Deutsch (1989): Quantum Computational Networks",
    subtitle: "Universal quantum gate decomposition proofs",
    description: "Working through Deutsch's seminal paper establishing that any physical quantum evolution can be approximated to arbitrary accuracy by networks of simple unitary gates.",
    tags: ["Deutsch", "Universal Gates", "Quantum Circuit Model"],
    takeaway: "Computation is governed by the laws of physics, not human mathematical convenience.",
  },
  {
    id: "learning-journal-nielsen",
    category: "journal",
    categoryLabel: "Learning Journal",
    date: "Self-Study Entry",
    title: "Working Through Nielsen & Chuang: Chapter by Chapter",
    subtitle: "Personal reflections on density matrices & Schmidt decomposition",
    description: "Documenting my journey through the 'Bible' of quantum computation. Deriving partial traces, understanding bipartite entanglement, and realizing why mixed states require density operator formalism rather than pure state vectors.",
    tags: ["Nielsen & Chuang", "Density Operators", "Self-Study"],
    takeaway: "Encountering mathematical formalisms firsthand is 10x more illuminating than watching summary videos.",
  },
  {
    id: "wave-interference-note",
    category: "notes",
    categoryLabel: "Physics Note",
    date: "Quantum Mechanics Study",
    title: "Double-Slit Interference & The Indistinguishability of Paths",
    subtitle: "Constructive vs Destructive Interference of Probability Amplitudes",
    description: "Exploring how quantum particles interfere with themselves. Deriving the interference term 2|ψ₁||ψ₂|cos(φ₁ - φ₂) and understanding why acquiring 'which-path' information destroys the interference fringes.",
    tags: ["Wave-Particle Duality", "Interference", "Which-Way Info"],
    takeaway: "Interference exists precisely because amplitudes add before squaring to calculate probability.",
  },
];

export function QuantumLab() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<LabCategory>("all");

  const filteredItems = activeCategory === "all"
    ? LAB_ITEMS
    : LAB_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="quantum-lab"
      aria-label="Quantum Lab"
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
                04 / Digital Laboratory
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
              Quantum Lab
            </motion.p>
            <motion.p
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-base sm:text-lg text-white/60 max-w-2xl mt-4 font-normal leading-relaxed"
            >
              An evolving collection of experiments, simulations, notes, ideas, and research documenting my exploration of quantum computing.
            </motion.p>
          </div>

          {/* Interactive Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Records" },
                { id: "simulations", label: "Simulations" },
                { id: "notes", label: "Notes" },
                { id: "papers", label: "Paper Reviews" },
                { id: "journal", label: "Learning Journal" },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                  activeCategory === cat.id
                    ? "bg-white text-black border-white font-medium"
                    : "bg-white/[0.03] text-white/60 border-white/[0.1] hover:text-white hover:border-white/30"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3D Interactive Bloch Sphere Instrument */}
        <motion.div
          variants={paragraphScrollVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mb-14"
        >
          <BlochSphereCanvas />
        </motion.div>

        {/* Evolving Notebook Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="group relative rounded-2xl p-7 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category & Date */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-cyan-300">
                      {item.categoryLabel}
                    </span>
                    <span className="text-[11px] font-mono text-white/40">
                      {item.date}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-heading text-lg font-medium text-white group-hover:text-white transition-colors mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-white/45 mb-4">
                    {item.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-white/65 font-normal leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Footer Insight & Tags */}
                <div>
                  <div className="p-3 rounded-lg bg-black/40 border border-white/[0.05] mb-4">
                    <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider block mb-1">
                      Personal Insight
                    </span>
                    <p className="text-xs font-mono text-cyan-200/90 leading-relaxed italic">
                      &ldquo;{item.takeaway}&rdquo;
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/[0.06]">
                    {item.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-white/50">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
