"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Award, Layers, CheckCircle2, Lock } from "lucide-react";

export function FeaturedInnovation() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="featured-patent"
      aria-label="Featured Patent: Post-Quantum Protocol"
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
          className="flex items-center gap-3 mb-6"
        >
          <span className="h-px w-8 bg-amber-400" aria-hidden="true" />
          <h2 className="text-xs sm:text-sm font-mono tracking-widest text-amber-400 uppercase">
            03 / Featured Patent
          </h2>
        </motion.div>

        {/* Hero Title & Application Metadata */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 mb-16 sm:mb-20">
          <motion.div
            variants={headingScrollVariants}
            custom={prefersReduced}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-3xl"
          >
            <h3 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.14] tracking-tight text-white/95">
              Kyber KEM and AEGIS Authenticated Encryption
            </h3>
            <p className="font-heading text-xl sm:text-2xl text-amber-300/90 font-normal tracking-tight mt-3">
              A Quantum-Resistant Authentication and Key Agreement Protocol for 6G-Enabled Smart Home and IoT Systems
            </p>
            <p className="font-mono text-sm text-white/50 mt-4 leading-relaxed">
              Published Indian Patent Application (Under Examination) • Application No: <span className="text-white font-medium">202641085228</span>
            </p>
          </motion.div>

          {/* Official Patent Badge */}
          <motion.div
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="shrink-0 rounded-2xl border border-amber-500/30 bg-amber-500/[0.05] p-6 backdrop-blur-sm max-w-xs"
          >
            <div className="flex items-center gap-2 text-amber-300 text-xs font-mono mb-2 uppercase tracking-wider">
              <Award size={16} />
              <span>Official Patent Filing</span>
            </div>
            <p className="text-xs font-mono text-white/80 leading-relaxed mb-3">
              Filing Authority: Indian Patent Office
              <br />
              App No: 202641085228
              <br />
              Status: Published & Under Examination
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <CheckCircle2 size={13} />
              <span>Priority Date Established</span>
            </div>
          </motion.div>
        </div>

        {/* Narrative & Contribution Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Context, Problem & Solution */}
          <div className="md:col-span-7 flex flex-col gap-8">
            {/* The Research Context */}
            <motion.div
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8"
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                <Lock size={15} className="text-cyan-400" />
                <span>The Research Motivation</span>
              </div>
              <p className="text-base text-white/80 font-normal leading-relaxed mb-4">
                As classical computing approaches the threshold of practical quantum cryptanalysis (Shor&apos;s algorithm), standard public-key schemes like RSA and Elliptic Curve Diffie-Hellman (ECDH) face catastrophic compromise. For next-generation 6G smart homes and IoT fabrics, existing post-quantum candidates often impose prohibitive computational and packet overhead on ultra-low-power microcontrollers.
              </p>
              <p className="text-sm text-white/60 leading-relaxed">
                This research addresses the urgent intersection of quantum-resistant security and resource-constrained edge computing.
              </p>
            </motion.div>

            {/* The Protocol Design */}
            <motion.div
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border border-cyan-500/20 bg-cyan-950/[0.08] p-8"
            >
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-3">
                <Layers size={15} />
                <span>The Proposed Protocol</span>
              </div>
              <p className="text-base text-white/85 font-normal leading-relaxed mb-3">
                The protocol synthesizes lattice-based Key Encapsulation (CRYSTALS-Kyber / ML-KEM) with high-speed AEGIS authenticated encryption with associated data (AEAD).
              </p>
              <p className="text-sm text-white/65 leading-relaxed">
                By optimizing the mutual authentication handshake and session key agreement pipeline, the protocol secures 6G smart home ecosystems against quantum eavesdropping while preserving sub-millisecond connection latencies.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Personal Contribution & Honest Scope */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* My Authentic Contribution */}
            <motion.div
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border border-amber-500/25 bg-black/60 p-7"
            >
              <span className="text-xs font-mono text-amber-300 uppercase tracking-wider block mb-4">
                My Contribution to the Research
              </span>

              <p className="text-xs font-mono text-white/50 mb-4 leading-relaxed">
                This patent application was developed collaboratively with co-inventors. My active contributions included:
              </p>

              <div className="flex flex-col gap-3">
                {[
                  { title: "Research Ideation", desc: "Identifying vulnerabilities in legacy IoT handshakes under quantum adversary models." },
                  { title: "Algorithm Discussions", desc: "Evaluating lattice parameter sets (Kyber-512 vs Kyber-768) and AEGIS cipher rounds." },
                  { title: "Simulation Work", desc: "Running simulation benchmarks to evaluate key exchange latency and packet overhead." },
                  { title: "Collaborative Protocol Development", desc: "Iterating on the state machine for message flow and error recovery." },
                ].map((item, idx) => (
                  <div key={item.title} className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <span className="text-xs font-mono text-white font-medium block mb-1">
                      0{idx + 1}. {item.title}
                    </span>
                    <span className="text-xs text-white/60 leading-relaxed">
                      {item.desc}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Intellectual Honesty Callout */}
            <motion.div
              variants={paragraphScrollVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6"
            >
              <span className="text-xs font-mono text-white/40 uppercase tracking-wider block mb-2">
                Academic Honesty
              </span>
              <p className="text-xs text-white/60 leading-relaxed">
                I do not claim sole ownership of this invention. Working with co-inventors taught me the rigor of collaborative research, patent claims drafting, and translating theoretical cryptography into verifiable protocol simulations.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
