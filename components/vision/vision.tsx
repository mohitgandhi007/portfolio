"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Cpu, Network, Sparkles, Orbit, Compass, Layers } from "lucide-react";

interface VisionPillar {
  icon: React.ElementType;
  title: string;
  timeframe: string;
  description: string;
  inquiry: string;
}

const VISION_PILLARS: VisionPillar[] = [
  {
    icon: Orbit,
    title: "Quantum Algorithms & Complexity",
    timeframe: "Next 5 Years",
    description: "Formulating variational quantum algorithms, quantum phase estimation variants, and state-preparation protocols that exhibit provable super-polynomial advantages under NISQ and early logical qubit regimes.",
    inquiry: "How do algorithmic structures adapt when state representations transition from binary registers to Hilbert spaces?",
  },
  {
    icon: Sparkles,
    title: "Quantum Machine Learning",
    timeframe: "Next 5–8 Years",
    description: "Investigating parameterized quantum circuits as expressible hypothesis classes for high-dimensional feature spaces, barren plateau mitigation, and geometric quantum deep learning.",
    inquiry: "Can entanglement topologies provide inductive biases unattainable by classical transformer architectures?",
  },
  {
    icon: Cpu,
    title: "Future Computing Architectures",
    timeframe: "Next 10 Years",
    description: "Designing hybrid classical-quantum compiler pipelines, cryogenic control planes, and co-processor interconnects capable of microsecond orchestration between GPUs and QPU registers.",
    inquiry: "What is the minimal latency envelope required to synchronize classical gradient descent with quantum state measurement?",
  },
  {
    icon: Layers,
    title: "Fault-Tolerant Error Correction",
    timeframe: "Long Horizon",
    description: "Contributing toward topological surface codes, syndrome decoding with neural heuristics, and real-time fault identification to bring logical error rates below physical thresholds.",
    inquiry: "How do we scale syndrome decoding algorithms to megahertz throughput before decoherence destroys the logical state?",
  },
  {
    icon: Network,
    title: "Distributed Intelligent Systems",
    timeframe: "Continuous",
    description: "Architecting decentralized consensus and verification networks that scale across heterogeneous clusters, preparing infrastructure for future quantum key distribution and quantum networks.",
    inquiry: "How will distributed state consistency evolve when non-local entanglement links geographically separated nodes?",
  },
  {
    icon: Compass,
    title: "Scientific Software Instruments",
    timeframe: "Lifelong Craft",
    description: "Building open, verifiable, and mathematically rigorous simulation frameworks that empower researchers worldwide to explore physical and computational frontiers.",
    inquiry: "Why should deep scientific instruments remain locked in proprietary silos when collaborative rigor accelerates human discovery?",
  },
];

export function Vision() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="vision"
      aria-label="Decade Vision"
      className="relative w-full border-t border-white/[0.08] bg-[#050505] py-28 sm:py-36 md:py-44 px-6 sm:px-10 md:px-16 lg:px-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-24">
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
                02 / Long-Term Vision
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
              Where computation goes next: A ten-year trajectory at the intersection of physics and intelligence.
            </motion.p>
          </div>

          <motion.p
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs sm:text-sm font-mono text-white/40 max-w-xs md:text-right"
          >
            NOT TRENDS. NOT FRAMEWORKS.
            <br />
            THE FUNDAMENTAL LIMITS OF WHAT CAN BE COMPUTED.
          </motion.p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {VISION_PILLARS.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                variants={paragraphScrollVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="group relative rounded-2xl p-7 sm:p-8 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between"
              >
                {/* Subtle gradient highlight */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-white/[0.04] via-transparent to-cyan-500/[0.03]"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.1] text-white/80 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors duration-300">
                      <IconComponent size={18} />
                    </div>
                    <span className="text-[11px] font-mono tracking-wider text-white/40 uppercase">
                      {pillar.timeframe}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-medium text-white/95 mb-3 group-hover:text-white transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-sm text-white/65 font-normal leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/[0.06]">
                  <p className="text-xs font-mono italic text-white/45 leading-relaxed">
                    &ldquo;{pillar.inquiry}&rdquo;
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
