"use client";

import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { gsap, getGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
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

interface ProjectCardProps {
  project: Project;
  index: number;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  // DOM References for 3D Camera & Layer Structure
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rigRef = useRef<HTMLDivElement | null>(null);
  const imageFrameRef = useRef<HTMLDivElement | null>(null);
  const lightRollOffRef = useRef<HTMLDivElement | null>(null);
  const specularSheenRef = useRef<HTMLDivElement | null>(null);
  const ambientFloorShadowRef = useRef<HTMLDivElement | null>(null);
  const floatingUiRef = useRef<HTMLDivElement | null>(null);
  const backdropNumberRef = useRef<HTMLDivElement | null>(null);

  const isReducedMotion = useReducedMotion();

  // Mouse quick interpolation references
  const quickXRef = useRef<((val: number) => void) | null>(null);
  const quickYRef = useRef<((val: number) => void) | null>(null);
  const quickTiltYRef = useRef<((val: number) => void) | null>(null);
  const quickFloatXRef = useRef<((val: number) => void) | null>(null);
  const quickFloatYRef = useRef<((val: number) => void) | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    getGSAP();

    const stage = stageRef.current;
    const rig = rigRef.current;
    const imageFrame = imageFrameRef.current;
    const lightRollOff = lightRollOffRef.current;
    const specularSheen = specularSheenRef.current;
    const ambientFloorShadow = ambientFloorShadowRef.current;
    const floatingUi = floatingUiRef.current;
    const backdropNumber = backdropNumberRef.current;

    if (!stage || !rig) return;

    // Responsive calibration:
    // Desktop: 7.5° max bend
    // Tablet: 5.2° max bend
    // Mobile: 3.6° max bend (~50% reduction to preserve illusion without clipping)
    const isMobile = window.innerWidth < 768;
    const isTablet = window.innerWidth >= 768 && window.innerWidth < 1024;
    const maxBend = isReducedMotion ? 0 : isMobile ? 3.6 : isTablet ? 5.2 : 7.6;
    const basePerspective = isMobile ? 1200 : isTablet ? 1350 : 1500;
    const deepPerspective = isMobile ? 1020 : isTablet ? 1100 : 1080;

    // Set up 3D Virtual Camera Stage
    gsap.set(stage, {
      perspective: basePerspective,
      perspectiveOrigin: "50% 16%", // Virtual camera eye-line anchored near top edge
    });

    // Set up the Physical 3D Display Rig (Top Center strictly anchored!)
    gsap.set(rig, {
      transformOrigin: "50% 0%", // Top edge remains stationary and straight
      transformStyle: "preserve-3d",
      rotateX: 0,
      y: 60,
      scale: 0.98,
      opacity: 0.35,
    });

    // Set initial lighting and ambient floor shadow
    if (lightRollOff) gsap.set(lightRollOff, { opacity: 0 });
    if (specularSheen) gsap.set(specularSheen, { xPercent: -20, opacity: 0 });
    if (ambientFloorShadow) {
      gsap.set(ambientFloorShadow, {
        opacity: 0.35,
        scale: 0.96,
        y: 0,
        filter: "blur(28px)",
      });
    }

    // Set depth layers
    if (backdropNumber) gsap.set(backdropNumber, { z: -35 });
    if (imageFrame) gsap.set(imageFrame, { z: 18, transformStyle: "preserve-3d" });
    if (floatingUi) gsap.set(floatingUi, { z: 38 });

    // Build Master Cinematic ScrollTrigger Timeline
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top bottom", // Starts as section enters viewport
          end: "bottom top",   // Ends as section leaves viewport
          scrub: 1.2,          // Weighted physical inertia
          onUpdate: (self) => {
            // Microdetail: velocity-sensitive optical motion blur during fast scrolling
            if (!isReducedMotion && imageFrame) {
              const speed = Math.abs(self.getVelocity());
              // Max 1.2px blur during rapid flick, dropping instantly to 0px when static
              const blurPx = Math.min(1.2, speed / 3000);
              imageFrame.style.filter = blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : "none";
            }
          },
        },
      });

      // -------------------------------------------------------------
      // PHASE 1: SCROLL IN & BEND REVEAL (Progress 0.0 -> 0.5)
      // As user scrolls toward project:
      // - Rig moves from y:60 -> 0, opacity: 0.35 -> 1
      // - Virtual camera push-in: scale 0.98 -> 1.012, z: 0 -> 20px
      // - Physical OLED bend: rotateX 0° -> maxBend (top pinned at 50% 0%)
      // - Perspective intensifies: 1500px -> 1080px
      // - Light roll-off intensifies as bottom angles away into depth
      // - Specular reflection travels smoothly across surface
      // - Floor shadow diffuses as lower edge recedes in 3D space
      // -------------------------------------------------------------
      tl.to(
        rig,
        {
          opacity: 1,
          y: 0,
          scale: 1.012,
          rotateX: maxBend,
          z: 20,
          duration: 0.5,
          ease: "power2.out",
        },
        0
      );

      tl.to(
        stage,
        {
          perspective: deepPerspective,
          duration: 0.5,
          ease: "power2.out",
        },
        0
      );

      if (lightRollOff) {
        tl.to(
          lightRollOff,
          {
            opacity: 0.22,
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );
      }

      if (specularSheen) {
        tl.to(
          specularSheen,
          {
            xPercent: 45,
            opacity: 0.25,
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );
      }

      if (ambientFloorShadow) {
        tl.to(
          ambientFloorShadow,
          {
            opacity: 0.75,
            scale: 1.04,
            y: 28,
            filter: "blur(65px)",
            duration: 0.5,
            ease: "power2.out",
          },
          0
        );
      }

      // -------------------------------------------------------------
      // PHASE 2: SCROLL EXIT & BEND REVERSE (Progress 0.5 -> 1.0)
      // As user scrolls past project:
      // - rotateX returns smoothly to 0° (reversing the bend!)
      // - Virtual camera pulls back: scale 1.012 -> 0.98, z: 20 -> 0px
      // - Perspective returns to neutral
      // - Lighting shifts back naturally
      // - Next project inherits continuous virtual camera space
      // -------------------------------------------------------------
      tl.to(
        rig,
        {
          scale: 0.98,
          rotateX: 0,
          z: 0,
          opacity: 0.35,
          duration: 0.5,
          ease: "power2.in",
        },
        0.5
      );

      tl.to(
        stage,
        {
          perspective: basePerspective,
          duration: 0.5,
          ease: "power2.in",
        },
        0.5
      );

      if (lightRollOff) {
        tl.to(
          lightRollOff,
          {
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
          },
          0.5
        );
      }

      if (specularSheen) {
        tl.to(
          specularSheen,
          {
            xPercent: 110,
            opacity: 0,
            duration: 0.5,
            ease: "power2.in",
          },
          0.5
        );
      }

      if (ambientFloorShadow) {
        tl.to(
          ambientFloorShadow,
          {
            opacity: 0.3,
            scale: 0.95,
            y: 0,
            filter: "blur(30px)",
            duration: 0.5,
            ease: "power2.in",
          },
          0.5
        );
      }
    }, stageRef);

    // Set up GSAP quickTo for smooth 2-4px mouse parallax
    if (imageFrame && floatingUi) {
      quickXRef.current = gsap.quickTo(imageFrame, "x", { duration: 0.75, ease: "power3.out" });
      quickYRef.current = gsap.quickTo(imageFrame, "y", { duration: 0.75, ease: "power3.out" });
      quickTiltYRef.current = gsap.quickTo(rig, "rotateY", { duration: 0.75, ease: "power3.out" });
      quickFloatXRef.current = gsap.quickTo(floatingUi, "x", { duration: 0.55, ease: "power3.out" });
      quickFloatYRef.current = gsap.quickTo(floatingUi, "y", { duration: 0.55, ease: "power3.out" });
    }

    return () => {
      ctx.revert();
    };
  }, [isReducedMotion]);

  // Subtle Mouse Parallax Handler (strictly 2–4px, weighted feel)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!rigRef.current) return;
    const rect = rigRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;

    // Image moves opposite by max 3px (heavy, non-floating)
    quickXRef.current?.(-normX * 3);
    quickYRef.current?.(-normY * 3);

    // Floating UI elements move by 4px in natural depth plane
    quickFloatXRef.current?.(normX * 4);
    quickFloatYRef.current?.(normY * 4);

    // Subtle yaw tilt (max 1.4 degrees, complementing the bend)
    quickTiltYRef.current?.(normX * 1.4);
  };

  const handleMouseLeave = () => {
    quickXRef.current?.(0);
    quickYRef.current?.(0);
    quickTiltYRef.current?.(0);
    quickFloatXRef.current?.(0);
    quickFloatYRef.current?.(0);
  };

  return (
    <div
      ref={stageRef}
      className="relative w-full min-h-[84vh] lg:min-h-[90vh] flex flex-col justify-center py-12 sm:py-16 md:py-24 select-none"
      style={{
        // 3D Virtual Camera Space
        transformStyle: "preserve-3d",
      }}
    >
      {/* Layer -1: Massive Project Number in -Z Depth */}
      <div
        ref={backdropNumberRef}
        aria-hidden="true"
        className="absolute top-0 right-0 sm:right-6 select-none pointer-events-none -z-10 overflow-hidden font-heading text-8xl sm:text-[160px] md:text-[220px] font-extrabold text-white/[0.03] tracking-tighter leading-none will-change-transform"
      >
        {project.number}
      </div>

      {/* Layer 0: Ambient Floor Drop Shadow that diffuses as lower edge curves into -Z */}
      <div
        ref={ambientFloorShadowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 sm:inset-x-14 bottom-4 h-36 rounded-[40px] bg-black/80 -z-10 will-change-transform"
      />

      {/* Layer 1: Physical Bending Display Rig (Top-Anchored with transform-origin: 50% 0%) */}
      <article
        ref={rigRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(project)}
        data-cursor="project"
        className="group relative w-full cursor-pointer rounded-3xl sm:rounded-[36px] bg-[#07070a]/92 backdrop-blur-2xl border border-white/[0.08] hover:border-white/[0.18] border-t-white/[0.16] p-6 sm:p-8 md:p-10 transition-colors duration-500 shadow-[0_24px_80px_rgba(0,0,0,0.85)] will-change-transform"
        style={{
          transformOrigin: "50% 0%", // Pinned top edge
          transformStyle: "preserve-3d",
        }}
      >
        <div className="flex flex-col gap-8 md:gap-10" style={{ transformStyle: "preserve-3d" }}>
          {/* Header Bar: Category, Number & Year */}
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-white/40 tracking-widest uppercase">
                {project.number}
              </span>
              <span className="text-white/20">•</span>
              <span className="font-mono text-xs text-white/70 uppercase tracking-wider">
                {project.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-white/40 bg-white/[0.04] border border-white/[0.08] px-3 py-1 rounded-full">
                {project.year}
              </span>
            </div>
          </div>

          {/* Title & Narrative Launch Typography */}
          <div className="flex flex-col gap-4 max-w-4xl">
            <h3 className="font-heading text-3xl sm:text-5xl md:text-6xl font-extrabold text-white tracking-tight leading-[1.08]">
              {project.title}
            </h3>

            <p className="text-base sm:text-lg md:text-xl text-white/60 font-normal leading-relaxed max-w-3xl">
              {project.tagline}
            </p>
          </div>

          {/* Layer 2: 3D Image Display Container (translateZ: 18px) */}
          <div
            ref={imageFrameRef}
            className="relative w-full aspect-[16/9] sm:aspect-[16/10] overflow-hidden rounded-2xl sm:rounded-3xl border border-white/[0.1] border-t-white/[0.2] bg-black shadow-[0_20px_60px_rgba(0,0,0,0.9)] will-change-transform"
            style={{
              transformStyle: "preserve-3d",
            }}
          >
            {/* The Crisp Showcase Image */}
            <div className="relative w-full h-full will-change-transform">
              <Image
                src={project.image}
                alt={`${project.title} — ${project.subtitle}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1440px) 95vw, 1300px"
                className="object-cover object-center filter contrast-[1.02] brightness-[0.98]"
                priority={index === 0}
                quality={85}
              />
            </div>

            {/* Apple Product Lighting: Top Edge Razor Highlight */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none z-10"
            />

            {/* Subtle Specular Sheen moving across OLED surface */}
            <div
              ref={specularSheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 w-full h-full will-change-transform"
              style={{
                background:
                  "linear-gradient(105deg, transparent 35%, rgba(255, 255, 255, 0.08) 50%, transparent 65%)",
              }}
            />

            {/* Curvature Light Roll-off Shading: Simulates surface curving away from overhead key light */}
            <div
              ref={lightRollOffRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 will-change-transform"
              style={{
                background:
                  "linear-gradient(to bottom, transparent 45%, rgba(0, 0, 0, 0.15) 75%, rgba(0, 0, 0, 0.45) 100%)",
              }}
            />

            {/* Bottom vignette for text contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/75 via-black/15 to-transparent"
            />

            {/* Layer 3: Floating UI Elements in +Z Space (translateZ: 38px) */}
            <div
              ref={floatingUiRef}
              className="absolute inset-0 pointer-events-none will-change-transform"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Floating Live Indicator Badge */}
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-white/12 text-[11px] font-mono tracking-wider text-white/80 shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{project.primaryMetric.label}</span>
                  <span className="text-emerald-400 font-bold">
                    {project.primaryMetric.value}
                  </span>
                </div>
              </div>

              {/* Floating Magnetic Case Study Button */}
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 pointer-events-auto">
                <div
                  data-cursor="button"
                  data-project-cta="true"
                  className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-white/[0.12] hover:bg-white/[0.22] backdrop-blur-xl border border-white/20 shadow-[0_12px_32px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:scale-105"
                >
                  <span>Read Full Case Study</span>
                  <ArrowUpRight
                    size={14}
                    className="text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Key Metrics & Technologies Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col gap-0.5">
                <span className="font-heading text-lg sm:text-xl font-bold text-white tracking-tight">
                  {m.value}
                </span>
                <span className="font-mono text-[10px] sm:text-xs text-white/40 uppercase tracking-wider">
                  {m.label}
                </span>
              </div>
            ))}
          </div>

          {/* Action Row & Tech Tags */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] text-white/50 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Direct GitHub Link */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 text-xs font-mono text-white/60 hover:text-white transition-colors duration-200"
              aria-label={`GitHub repository for ${project.title}`}
            >
              <GithubIcon size={14} />
              <span>Inspect Source</span>
              <ExternalLink size={11} className="text-white/40" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}
