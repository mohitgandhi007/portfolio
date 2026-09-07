"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Interactive Ambient Glow for the Hero
 * - Subtly tracks the cursor across the 100vh viewport
 * - High-performance GPU translation via gsap.quickTo
 * - Deep, desaturated dusk tint (no neon) with heavy damping
 */
export function HeroAmbientGlow() {
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el || typeof window === "undefined") return;

    // Center initial position
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    gsap.set(el, { x: centerX, y: centerY, xPercent: -50, yPercent: -50 });

    const xTo = gsap.quickTo(el, "x", { duration: 1.4, ease: "power2.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 1.4, ease: "power2.out" });

    const handleMouseMove = (e: MouseEvent) => {
      // Subtle parallax range
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 -z-10 w-[720px] h-[720px] rounded-full opacity-60 mix-blend-screen gpu-accelerated"
      style={{
        background:
          "radial-gradient(circle, rgba(42, 48, 68, 0.22) 0%, rgba(24, 28, 40, 0.08) 50%, transparent 70%)",
        filter: "blur(110px)",
      }}
    />
  );
}
