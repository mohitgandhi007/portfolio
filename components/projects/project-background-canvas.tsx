"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ProjectBackgroundCanvasProps {
  activeProjectId?: string;
}

export function ProjectBackgroundCanvas({ activeProjectId = "kompel-pharma" }: ProjectBackgroundCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || isReducedMotion) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener("resize", handleResize, { passive: true });

    // State for lattice / particles / orbits
    let time = 0;

    // Molecular nodes for Project 1
    const moleculeNodes = Array.from({ length: 18 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      radius: Math.random() * 2 + 1.5,
    }));

    // Space particles for Project 3
    const stars = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.5 + 0.2,
      speed: Math.random() * 0.2 + 0.05,
    }));

    const render = () => {
      time += 0.015;
      ctx.clearRect(0, 0, width, height);

      if (activeProjectId === "kompel-pharma") {
        // Subtle molecular lattice (Emerald / Cyan)
        ctx.strokeStyle = "rgba(16, 185, 129, 0.06)";
        ctx.fillStyle = "rgba(16, 185, 129, 0.18)";

        for (let i = 0; i < moleculeNodes.length; i++) {
          const node = moleculeNodes[i];
          node.x += node.vx;
          node.y += node.vy;

          if (node.x < 0) node.x = width;
          if (node.x > width) node.x = 0;
          if (node.y < 0) node.y = height;
          if (node.y > height) node.y = 0;

          // Connect adjacent nodes
          for (let j = i + 1; j < moleculeNodes.length; j++) {
            const other = moleculeNodes[j];
            const dx = other.x - node.x;
            const dy = other.y - node.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 180) {
              ctx.lineWidth = (1 - dist / 180) * 1.2;
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(other.x, other.y);
              ctx.stroke();
            }
          }

          // Node circles
          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (activeProjectId === "quantum-drug-discovery") {
        // Minimal Quantum Probability Wave (Violet / Cyan)
        ctx.lineWidth = 1.5;
        const waves = 3;

        for (let w = 0; w < waves; w++) {
          const alpha = 0.08 - w * 0.02;
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.beginPath();

          const baseY = height * 0.45 + w * 40;
          for (let x = 0; x < width; x += 12) {
            // Gaussian envelope modulated by sinusoidal carrier
            const normX = (x - width * 0.5) / (width * 0.3);
            const gaussian = Math.exp(-normX * normX);
            const y =
              baseY +
              Math.sin(x * 0.008 + time * (1.2 + w * 0.4)) * 35 * gaussian +
              Math.cos(x * 0.015 - time) * 15 * gaussian;

            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.stroke();
        }
      } else if (activeProjectId === "space-odyssey") {
        // Deep Space Particles & Orbital Rings (Celestial Sky / Indigo)
        // Draw subtle orbital arc
        ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(
          width * 0.5,
          height * 0.6,
          width * 0.45,
          height * 0.28,
          -0.2,
          0,
          Math.PI * 2
        );
        ctx.stroke();

        // Stars drifting
        for (const star of stars) {
          star.y -= star.speed;
          if (star.y < 0) {
            star.y = height;
            star.x = Math.random() * width;
          }

          const pulse = Math.sin(time * 2 + star.x) * 0.2 + 0.8;
          ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity * pulse * 0.4})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeProjectId, isReducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none -z-10 overflow-hidden"
    >
      <canvas ref={canvasRef} className="w-full h-full opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-transparent to-[#050505]" />
    </div>
  );
}
