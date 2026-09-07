"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Atom, Terminal, Binary, Network, Eye, Layers, Server } from "lucide-react";

interface StackGroup {
  category: string;
  icon: React.ElementType;
  description: string;
  items: string[];
}

const STACK_GROUPS: StackGroup[] = [
  {
    category: "Quantum Ecosystem",
    icon: Atom,
    description: "Quantum circuit composition, state vector simulation, and transpiler pipelines.",
    items: ["Qiskit SDK", "Cirq", "OpenQASM 3.0", "PennyLane", "QIR (Quantum IR)", "QuTiP"],
  },
  {
    category: "Scientific Computing & Numerics",
    icon: Binary,
    description: "Matrix decompositions, Hamiltonian simulation, and symbolic algebra.",
    items: ["NumPy", "SciPy", "SymPy", "NetworkX", "BLAS / LAPACK", "Matplotlib"],
  },
  {
    category: "Programming Languages",
    icon: Terminal,
    description: "High-performance systems programming and algorithm formulation.",
    items: ["Python 3.12+", "Rust", "C / C++", "TypeScript", "CUDA (Basics)", "SQL"],
  },
  {
    category: "Artificial Intelligence & Reasoning",
    icon: Network,
    description: "Neuro-symbolic architectures, agent runtimes, and representation learning.",
    items: ["PyTorch", "Transformers", "LangGraph / Agents", "TensorRT", "FAISS Vector Indexes"],
  },
  {
    category: "Systems & Distributed Backend",
    icon: Server,
    description: "Low-latency networking, memory-mapped buffers, and event brokers.",
    items: ["Node.js / Bun", "Web Workers", "Protocol Buffers", "gRPC", "PostgreSQL", "Redis"],
  },
  {
    category: "Visualization & Graphics",
    icon: Eye,
    description: "Real-time state rendering, WebGL shaders, and high-framerate instruments.",
    items: ["WebGL / GLSL", "Three.js", "Canvas 2D API", "Framer Motion", "GSAP / Flip"],
  },
  {
    category: "Developer & Research Infrastructure",
    icon: Layers,
    description: "Reproducible computational environments and continuous verification.",
    items: ["Git / GitHub Actions", "Docker / Linux (Debian)", "LLVM / Clang", "LaTeX / Typst", "JupyterLab"],
  },
];

export function EngineeringStack() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="engineering-stack"
      aria-label="Engineering Stack"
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
                09 / Engineering Stack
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
              Rigorous computational apparatus: Tools chosen for mathematical fidelity, performance, and depth.
            </motion.p>
          </div>

          <motion.p
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs sm:text-sm font-mono text-white/40 max-w-xs md:text-right"
          >
            NO VACUOUS FRAMEWORKS.
            <br />
            FOUNDATIONS ENGINEERED FOR RESEARCH DISCOVERY.
          </motion.p>
        </div>

        {/* Stack Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {STACK_GROUPS.map((group) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.category}
                variants={paragraphScrollVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="group relative rounded-2xl p-7 bg-white/[0.02] hover:bg-white/[0.04] border border-white/[0.08] hover:border-white/[0.18] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/70 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                      <Icon size={16} />
                    </div>
                    <h3 className="font-heading text-lg font-medium text-white group-hover:text-white">
                      {group.category}
                    </h3>
                  </div>

                  <p className="text-xs text-white/55 font-normal leading-relaxed mb-6">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-white/[0.06]">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs font-mono px-2.5 py-1 rounded bg-white/[0.03] border border-white/[0.06] text-white/80 group-hover:border-white/[0.12] transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
