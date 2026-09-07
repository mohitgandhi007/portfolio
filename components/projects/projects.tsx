"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  headingScrollVariants,
  paragraphScrollVariants,
} from "@/animations/scroll-animations";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import dynamic from "next/dynamic";
import { ProjectCard } from "./project-card";
import { ProjectBackgroundCanvas } from "./project-background-canvas";
import { PROJECTS, type Project } from "./projects-data";

const CaseStudyModal = dynamic(
  () => import("./case-study-modal").then((mod) => mod.CaseStudyModal),
  { ssr: false }
);

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string>("kompel-pharma");
  const isReducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-label="Selected Engineering Projects"
      className="relative w-full py-28 sm:py-36 md:py-48 px-4 sm:px-8 md:px-12 lg:px-16 overflow-visible"
    >
      {/* Dynamic 3D / Ambient Background Canvas tailored per project */}
      <ProjectBackgroundCanvas activeProjectId={activeProjectId} />

      <div className="max-w-7xl mx-auto flex flex-col gap-20 sm:gap-28 md:gap-36">
        {/* Section Editorial Header */}
        <div className="flex flex-col gap-4 pb-8 border-b border-white/[0.08]">
          {/* Kicker */}
          <motion.div
            variants={headingScrollVariants}
            custom={isReducedMotion}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex items-center gap-3"
          >
            <span className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
              09 / Featured Projects
            </span>
            <span className="text-white/20">•</span>
            <span className="font-mono text-xs text-white/40 uppercase tracking-widest">
              Real Engineering Systems
            </span>
          </motion.div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            {/* Heading */}
            <motion.h2
              variants={headingScrollVariants}
              custom={isReducedMotion}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight"
            >
              Selected Work &amp; Systems
            </motion.h2>

            {/* Paragraph */}
            <motion.p
              variants={paragraphScrollVariants}
              custom={isReducedMotion}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="text-sm sm:text-base text-white/55 max-w-md font-normal leading-relaxed"
            >
              Authentic software architectures spanning enterprise pharmaceutical ERP, variational quantum algorithms (QAOA) for molecular optimization, and autonomous orbital conjunction simulation.
            </motion.p>
          </div>
        </div>

        {/* Viewport Product Launch Showcase */}
        <div className="flex flex-col gap-24 sm:gap-32 md:gap-44">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              onMouseEnter={() => setActiveProjectId(project.id)}
            >
              <ProjectCard
                project={project}
                index={index}
                onSelect={(proj) => setSelectedProject(proj)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Cinematic Fullscreen Case Study Modal with 10 Detailed Sections */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
