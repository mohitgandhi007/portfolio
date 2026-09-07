"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { headingScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";

type ReadingTab = "books" | "papers" | "lecture-notes" | "courses";

interface ReadingItem {
  id: string;
  tab: ReadingTab;
  title: string;
  authorOrSource: string;
  reflection: string;
  status: string;
}

const READING_ITEMS: ReadingItem[] = [
  // Books
  {
    id: "nielsen-chuang",
    tab: "books",
    title: "Quantum Computation and Quantum Information",
    authorOrSource: "Michael A. Nielsen & Isaac L. Chuang",
    reflection: "The definitive reference. Reading through density operators, unitary transformations, projective measurement, and the stabilizer formalism. Challenging, dense, and deeply rewarding.",
    status: "Active Self-Study",
  },
  {
    id: "griffiths-qm",
    tab: "books",
    title: "Introduction to Quantum Mechanics",
    authorOrSource: "David J. Griffiths & Darrell F. Schroeter",
    reflection: "Building my physical foundation in Hilbert space wavefunctions, the time-dependent Schrödinger equation, particle-in-a-box, and the uncertainty principle.",
    status: "Core Reference",
  },
  {
    id: "feynman-vol3",
    tab: "books",
    title: "The Feynman Lectures on Physics (Vol. 3: Quantum Mechanics)",
    authorOrSource: "Richard P. Feynman, Robert B. Leighton, Matthew Sands",
    reflection: "Feynman's intuition for probability amplitudes, the double-slit experiment, and why quantum mechanics is impossible to explain with classical analogies.",
    status: "Finished Reading",
  },
  {
    id: "sicp",
    tab: "books",
    title: "Structure and Interpretation of Computer Programs",
    authorOrSource: "Harold Abelson & Gerald Jay Sussman",
    reflection: "Shaped how I think about computational processes, functional abstraction, and systems modeling during my first years of coding.",
    status: "Foundational",
  },

  // Research Papers
  {
    id: "nist-fips-203",
    tab: "papers",
    title: "NIST FIPS 203: Module-LWE Key Encapsulation (ML-KEM / Kyber)",
    authorOrSource: "National Institute of Standards and Technology (2024)",
    reflection: "Studied closely during our patent research on 6G IoT security. Understanding the Module Learning With Errors hardness assumption over polynomial rings.",
    status: "Annotated & Applied",
  },
  {
    id: "deutsch-1989",
    tab: "papers",
    title: "Quantum Computational Networks",
    authorOrSource: "David Deutsch (Proc. R. Soc. Lond. A, 1989)",
    reflection: "The paper that formalized the quantum circuit model. Proves that nature's laws allow universal quantum gate sets that can simulate any discrete quantum evolution.",
    status: "Read & Summarized",
  },
  {
    id: "preskill-2018",
    tab: "papers",
    title: "Quantum Computing in the NISQ Era and Beyond",
    authorOrSource: "John Preskill (Quantum 2, 79, 2018)",
    reflection: "A realistic, grounded roadmap of near-term noisy quantum devices, why error mitigation matters, and what is required to reach fault-tolerant logical qubits.",
    status: "Key Literature",
  },
  {
    id: "grover-1996",
    tab: "papers",
    title: "A Fast Quantum Mechanical Algorithm for Database Search",
    authorOrSource: "Lov K. Grover (ACM STOC, 1996)",
    reflection: "Working through the geometric interpretation of state rotation in the 2D subspace spanned by target and superposition states.",
    status: "Derivation Studied",
  },

  // Lecture Notes
  {
    id: "caltech-ph219",
    tab: "lecture-notes",
    title: "Caltech Physics 219: Quantum Information and Computation",
    authorOrSource: "Prof. John Preskill (Caltech)",
    reflection: "Invaluable public lecture notes covering quantum entanglement, Bell inequalities, density matrices, and quantum error correction theory.",
    status: "Continuous Reference",
  },
  {
    id: "mit-8370",
    tab: "lecture-notes",
    title: "MIT 8.370 / 18.435: Quantum Information Science",
    authorOrSource: "Prof. Peter Shor & Prof. Isaac Chuang (MIT OpenCourseWare)",
    reflection: "Clear pedagogical walkthroughs of the Quantum Fourier Transform, phase estimation, and Shor's factoring algorithm.",
    status: "Notes Completed",
  },
  {
    id: "susskind-qm",
    tab: "lecture-notes",
    title: "The Theoretical Minimum: Quantum Mechanics",
    authorOrSource: "Prof. Leonard Susskind (Stanford University)",
    reflection: "Clear explanation of bras, kets, inner products, and hermitian operators without skipping foundational linear algebra.",
    status: "Completed",
  },

  // Courses
  {
    id: "vit-cs-core",
    tab: "courses",
    title: "B.Tech Computer Science Core Curriculum",
    authorOrSource: "VIT Vellore",
    reflection: "My daily coursework: Automata & Formal Languages, Design and Analysis of Algorithms, Linear Algebra, Discrete Math, Computer Architecture, and Operating Systems.",
    status: "In Progress (Undergraduate)",
  },
  {
    id: "ibm-qiskit-course",
    tab: "courses",
    title: "IBM Quantum Learning: Fundamentals of Quantum Information",
    authorOrSource: "IBM Quantum",
    reflection: "Hands-on exercises writing Qiskit code, building circuits, simulating noise, and running algorithms on simulated state vectors.",
    status: "Self-Paced Exploration",
  },
];

export function ReadingList() {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<ReadingTab>("books");

  const filteredItems = READING_ITEMS.filter((item) => item.tab === activeTab);

  return (
    <section
      id="current-reading"
      aria-label="Current Reading & Continuous Learning"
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
                07 / Current Reading & Learning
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
              Continuous learning: Books, research papers, and lecture notes shaping my quantum journey.
            </motion.p>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "books", label: "Books" },
                { id: "papers", label: "Research Papers" },
                { id: "lecture-notes", label: "Lecture Notes" },
                { id: "courses", label: "Courses" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`text-xs font-mono px-3.5 py-1.5 rounded-full border transition-all duration-200 ${
                  activeTab === tab.id
                    ? "bg-white text-black border-white font-medium"
                    : "bg-white/[0.03] text-white/60 border-white/[0.1] hover:text-white hover:border-white/30"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Reading Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                className="group rounded-2xl p-7 bg-white/[0.015] hover:bg-white/[0.035] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-cyan-400/90 font-medium">
                      {item.authorOrSource}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-white/50">
                      {item.status}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg sm:text-xl font-medium text-white group-hover:text-white transition-colors mb-3 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/65 leading-relaxed font-normal">
                    {item.reflection}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
