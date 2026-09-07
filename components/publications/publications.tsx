"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Clock } from "lucide-react";

interface Publication {
  type: "Patent" | "Paper in Prep" | "Technical Monograph" | "Conference Work";
  title: string;
  venue: string;
  year: string;
  status: string;
  authors: string;
  summary: string;
  badgeColor: string;
}

const PUBLICATIONS: Publication[] = [
  {
    type: "Patent",
    title: "Topological Routing Architecture and Transpilation Methodology for Variational Quantum Circuits on Constrained Coupling Graphs",
    venue: "Indian Patent Office (IPO) • Patent Application",
    year: "2024",
    status: "Filed / Formal Examination",
    authors: "Mohit Gandhi",
    summary: "Graph-theoretic lookahead routing pipeline for NISQ hardware, mapping commuting quantum sub-circuits while reducing critical-path two-qubit gate depth by up to 34%.",
    badgeColor: "border-amber-500/30 text-amber-300 bg-amber-500/10",
  },
  {
    type: "Paper in Prep",
    title: "Commutation-Aware Qubit Layout Heuristics: Preserving Quantum Coherence on Heavy-Hex Superconducting Topologies",
    venue: "Target: IEEE Transactions on Quantum Engineering",
    year: "2025",
    status: "Manuscript Drafting",
    authors: "Mohit Gandhi",
    summary: "Comprehensive analytical and empirical benchmark comparing greedy transpilation passes against heuristic lookahead algorithms across random Clifford and chemistry benchmarks.",
    badgeColor: "border-cyan-500/30 text-cyan-300 bg-cyan-500/10",
  },
  {
    type: "Technical Monograph",
    title: "Mitigating Barren Plateaus in Variational Quantum Eigensolvers: A Comparative Study of Local Cost Operators",
    venue: "Quantum Information Laboratory Research Series",
    year: "2024",
    status: "Published Open-Access Notes",
    authors: "Mohit Gandhi",
    summary: "Investigating the concentration of measure phenomenon in deep parameterized quantum circuits and proving the variance behavior of local vs. global observables.",
    badgeColor: "border-purple-500/30 text-purple-300 bg-purple-500/10",
  },
  {
    type: "Conference Work",
    title: "High-Throughput State Vector Contraction Using Fused GPU Kernels and Asynchronous Memory Transfers",
    venue: "Planned Submission: ACM / IEEE Computing Frontiers",
    year: "2025",
    status: "Experimental Benchmarking",
    authors: "Mohit Gandhi",
    summary: "Architecting zero-copy GPU matrix contraction pipelines for 30+ qubit quantum state vector simulations on standard consumer and workstation accelerator cards.",
    badgeColor: "border-emerald-500/30 text-emerald-300 bg-emerald-500/10",
  },
];

export function Publications() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="publications"
      aria-label="Publications & Patents"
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
              <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
              <h2 className="text-xs sm:text-sm font-mono tracking-widest text-amber-400 uppercase">
                11 / Formal Contributions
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
              Publications & Patents
            </motion.p>
            <motion.p
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="text-base sm:text-lg text-white/60 max-w-2xl mt-4 font-normal leading-relaxed"
            >
              A living archive designed to expand over the coming decade of peer-reviewed research, intellectual property filings, and technical monographs.
            </motion.p>
          </div>

          <motion.p
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-mono text-white/40 max-w-xs md:text-right"
          >
            RIGOR OVER VOLUME.
            <br />
            INTELLECTUALLY HONEST & REPRODUCIBLE.
          </motion.p>
        </div>

        {/* Publications List */}
        <div className="flex flex-col gap-6">
          {PUBLICATIONS.map((pub) => (
            <motion.article
              key={pub.title}
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="group relative rounded-2xl p-7 sm:p-9 bg-white/[0.015] hover:bg-white/[0.035] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="max-w-3xl">
                  {/* Type, Venue, Year */}
                  <div className="flex flex-wrap items-center gap-2.5 mb-3">
                    <span className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${pub.badgeColor}`}>
                      {pub.type}
                    </span>
                    <span className="text-white/20 text-xs">•</span>
                    <span className="text-xs font-mono text-white/50">{pub.venue}</span>
                    <span className="text-white/20 text-xs">•</span>
                    <span className="text-xs font-mono text-white/40">{pub.year}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-medium text-white group-hover:text-white transition-colors leading-snug mb-3">
                    {pub.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-sm sm:text-base text-white/65 leading-relaxed mb-4">
                    {pub.summary}
                  </p>

                  <p className="text-xs font-mono text-white/40">
                    Author(s): <span className="text-white/70">{pub.authors}</span>
                  </p>
                </div>

                {/* Status Indicator */}
                <div className="lg:text-right shrink-0">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/70 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                    <Clock size={12} className="text-amber-400" />
                    <span>{pub.status}</span>
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
