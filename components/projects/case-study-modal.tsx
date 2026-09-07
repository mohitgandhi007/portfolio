"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ArrowUpRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  Layers,
  Compass,
  Rocket,
} from "lucide-react";
import { useLenis } from "@/hooks";
import { EASINGS } from "@/constants/design-tokens";
import type { Project } from "./projects-data";

function GithubIcon({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { lenis } = useLenis();
  const modalScrollRef = useRef<HTMLDivElement | null>(null);

  // Background scroll lock and Escape key listener
  useEffect(() => {
    if (project) {
      lenis?.stop();
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        lenis?.start();
      };
    } else {
      lenis?.start();
    }
  }, [project, lenis, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Case Study: ${project.title}`}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: EASINGS.easeOutExpo }}
          className="fixed inset-0 z-modal bg-[#040407] overflow-y-auto"
          ref={modalScrollRef}
          data-lenis-prevent="true"
        >
          {/* 1. Sticky Editorial Navigation Bar */}
          <header className="sticky top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 md:px-16 py-4 sm:py-5 bg-[#040407]/85 backdrop-blur-2xl border-b border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="group flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-white/60 hover:text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-full px-2 py-1 -ml-2"
              aria-label="Back to projects"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-1 transition-transform duration-200"
              />
              <span>Back to Projects</span>
            </button>

            <div className="flex items-center gap-3">
              <span className="font-heading font-bold text-sm tracking-tight text-white">
                {project.title}
              </span>
              <span className="hidden sm:inline font-mono text-xs text-white/30">•</span>
              <span className="hidden sm:inline font-mono text-xs text-white/50 uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono text-white/70 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] transition-colors duration-200"
              >
                <GithubIcon size={13} />
                <span>Source</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center w-8 h-8 rounded-full text-white/70 hover:text-white bg-white/[0.06] hover:bg-white/[0.14] border border-white/[0.1] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label="Close case study"
              >
                <X size={15} />
              </button>
            </div>
          </header>

          {/* 2. Fullscreen Case Study Container */}
          <main className="max-w-5xl mx-auto px-6 sm:px-10 md:px-16 py-12 sm:py-16 md:py-24 flex flex-col gap-16 sm:gap-20 md:gap-24">
            {/* Header: Project Number, Category, Title, Subtitle */}
            <div className="flex flex-col gap-5 border-b border-white/[0.08] pb-12">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest bg-cyan-950/40 border border-cyan-500/20 px-3 py-1 rounded-full">
                  Case Study {project.number}
                </span>
                <span className="font-mono text-xs text-white/40">{project.year}</span>
                <span className="text-white/20">•</span>
                <span className="font-mono text-xs text-white/50">{project.role}</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.06]">
                {project.title}
              </h1>

              <p className="font-heading text-xl sm:text-2xl text-white/70 font-medium tracking-tight max-w-3xl leading-relaxed">
                {project.subtitle}
              </p>
            </div>

            {/* Cinematic Hero Interface Asset */}
            <div className="relative w-full aspect-[16/9] overflow-hidden rounded-3xl border border-white/[0.1] shadow-[0_32px_90px_rgba(0,0,0,0.9)] bg-black">
              <Image
                src={project.image}
                alt={`${project.title} System Showcase`}
                fill
                sizes="(max-width: 1440px) 100vw, 1200px"
                className="object-cover object-center"
                priority
              />
            </div>

            {/* Metrics Quick Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
              {project.metrics.map((metric) => (
                <div key={metric.label} className="flex flex-col gap-1">
                  <span className="font-heading text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-white/40">
                    {metric.label}
                  </span>
                </div>
              ))}
            </div>

            {/* SECTION 1: OVERVIEW */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
                <Compass size={14} />
                <span>01 / Overview</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Executive Summary
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed font-normal">
                {project.overview}
              </p>
            </section>

            {/* SECTION 2: PROBLEM */}
            <section className="flex flex-col gap-4 p-6 sm:p-8 rounded-2xl bg-red-950/[0.08] border-l-2 border-red-500/50 border-y border-r border-white/[0.06]">
              <div className="flex items-center gap-2 text-red-400 font-mono text-xs uppercase tracking-widest">
                <AlertTriangle size={14} />
                <span>02 / The Problem</span>
              </div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white tracking-tight">
                Fundamental Friction & Constraints
              </h2>
              <p className="text-base sm:text-lg text-white/80 leading-relaxed font-normal">
                {project.problem}
              </p>
            </section>

            {/* SECTION 3: MOTIVATION */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-purple-400 font-mono text-xs uppercase tracking-widest">
                <Lightbulb size={14} />
                <span>03 / Motivation</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Engineering Intent
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed font-normal">
                {project.motivation}
              </p>
            </section>

            {/* SECTION 4: ARCHITECTURE */}
            <section className="flex flex-col gap-6 p-6 sm:p-8 rounded-2xl bg-[#09090e] border border-white/[0.08]">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                <Layers size={14} />
                <span>04 / Systems Architecture</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Architectural Blueprint & Flow
              </h2>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {project.architecture.summary}
              </p>

              {/* Architecture Diagram Steps */}
              <div className="flex flex-col gap-2.5 my-2">
                <span className="font-mono text-xs uppercase tracking-wider text-white/40">
                  Data Pipeline Stages:
                </span>
                <div className="flex flex-col gap-2">
                  {project.architecture.diagramFlow.map((step, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]"
                    >
                      <span className="font-mono text-xs font-bold text-cyan-400 mt-0.5">
                        {String(sIdx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs sm:text-sm text-white/85">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/75 leading-relaxed pt-2 border-t border-white/[0.06]">
                {project.architecture.details}
              </p>
            </section>

            {/* SECTION 5: TECHNOLOGY */}
            <section className="flex flex-col gap-6">
              <div className="flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-widest">
                <Cpu size={14} />
                <span>05 / Technology</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Stack Selection & Engineering Rationale
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.technology.stack.map((item, iIdx) => (
                  <div
                    key={iIdx}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-2.5"
                  >
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-white/80 font-mono">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                {project.technology.rationale}
              </p>
            </section>

            {/* SECTION 6: DEVELOPMENT JOURNEY */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-widest">
                <Rocket size={14} />
                <span>06 / Development Journey</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Iterative Implementation
              </h2>
              <p className="text-base sm:text-lg text-white/75 leading-relaxed font-normal">
                {project.developmentJourney}
              </p>
            </section>

            {/* SECTION 7: CHALLENGES */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-amber-400 font-mono text-xs uppercase tracking-widest">
                <AlertTriangle size={14} />
                <span>07 / Technical Challenges</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Hardest Problems Solved
              </h2>
              <div className="flex flex-col gap-3">
                {project.challenges.map((challenge, cIdx) => (
                  <div
                    key={cIdx}
                    className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-amber-400 font-bold shrink-0 mt-0.5">
                      [{String(cIdx + 1).padStart(2, "0")}]
                    </span>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 8: LESSONS LEARNED */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-widest">
                <Lightbulb size={14} />
                <span>08 / Lessons Learned</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Engineering Takeaways
              </h2>
              <div className="flex flex-col gap-3">
                {project.lessonsLearned.map((lesson, lIdx) => (
                  <div
                    key={lIdx}
                    className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-emerald-400 font-bold shrink-0 mt-0.5">
                      [{String(lIdx + 1).padStart(2, "0")}]
                    </span>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {lesson}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 9: FUTURE IMPROVEMENTS */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs uppercase tracking-widest">
                <Compass size={14} />
                <span>09 / Future Improvements</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Roadmap & Next Iterations
              </h2>
              <div className="flex flex-col gap-3">
                {project.futureImprovements.map((imp, fIdx) => (
                  <div
                    key={fIdx}
                    className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-start gap-3"
                  >
                    <span className="font-mono text-xs text-blue-400 font-bold shrink-0 mt-0.5">
                      [{String(fIdx + 1).padStart(2, "0")}]
                    </span>
                    <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                      {imp}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* SECTION 10: GITHUB REPOSITORY & FOOTER CTA */}
            <section className="p-8 sm:p-12 rounded-3xl bg-white/[0.02] border border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex flex-col gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                  10 / Codebase & Verification
                </span>
                <h3 className="font-heading text-2xl font-bold text-white">
                  Inspect the GitHub Repository
                </h3>
                <p className="text-sm text-white/50 max-w-md">
                  All architectures, tests, and commit histories are verifiable on GitHub.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs font-semibold text-black bg-white hover:bg-white/90 transition-colors duration-200"
                >
                  <GithubIcon size={15} />
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={14} />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.12] transition-colors duration-200"
                >
                  <span>Close</span>
                </button>
              </div>
            </section>
          </main>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
