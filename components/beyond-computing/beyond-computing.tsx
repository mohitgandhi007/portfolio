"use client";

import React from "react";
import { motion } from "framer-motion";
import { headingScrollVariants, paragraphScrollVariants } from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks";
import { Music, Eye, Compass, Book } from "lucide-react";

interface TangentItem {
  icon: React.ElementType;
  title: string;
  theme: string;
  reflection: string;
}

const TANGENTS: TangentItem[] = [
  {
    icon: Compass,
    title: "Theoretical Physics & Cosmology",
    theme: "Nature as an Information Engine",
    reflection:
      "Fascinated by the holographic principle and Wheeler’s 'It from bit' thesis. Understanding how physical entropy, black hole event horizons, and spacetime geometry relate to computational limits.",
  },
  {
    icon: Music,
    title: "Acoustics & Harmonic Wave Synthesis",
    theme: "Resonance & Fourier Analysis",
    reflection:
      "Playing instruments and designing spatial acoustic synthesizers. The mathematical symmetry of acoustic overtone series directly mirrors Hamiltonian wave equations in physical lattices.",
  },
  {
    icon: Eye,
    title: "Philosophy of Mind & Epistemology",
    theme: "Consciousness & Computational Bounds",
    reflection:
      "Reading Hofstadter, Dennett, and Penrose on Gödelian incompleteness, self-referential systems, and whether biological intelligence transcends classical Turing machine computability.",
  },
  {
    icon: Book,
    title: "Typography & Modern Editorial Craft",
    theme: "Visual Dignity & Clarity",
    reflection:
      "A passion for Swiss typography, grid systems, and book design. Complex ideas deserve calm, authoritative visual spaces that allow the reader to ponder without distraction.",
  },
];

export function BeyondComputing() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="beyond-computing"
      aria-label="Beyond Computing"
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
                14 / Tangential Inquiries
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
              Beyond computing: Pursuits that cross-pollinate and clarify scientific intuition.
            </motion.p>
          </div>

          <motion.p
            variants={paragraphScrollVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="text-xs font-mono text-white/40 max-w-xs md:text-right"
          >
            INTERDISCIPLINARY INQUIRY.
            <br />
            THE SUBTLE CURRENTS INSPIRING COMPUTATION.
          </motion.p>
        </div>

        {/* Tangents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TANGENTS.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={paragraphScrollVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="group rounded-2xl p-8 bg-white/[0.015] hover:bg-white/[0.035] border border-white/[0.06] hover:border-white/[0.14] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.03] border border-white/[0.08] text-white/70 group-hover:text-cyan-300 group-hover:border-cyan-500/30 transition-colors">
                      <Icon size={18} />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-wider text-white/40 uppercase block">
                        {item.theme}
                      </span>
                      <h3 className="font-heading text-xl font-medium text-white group-hover:text-white">
                        {item.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-white/65 font-normal leading-relaxed mt-4">
                    {item.reflection}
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
