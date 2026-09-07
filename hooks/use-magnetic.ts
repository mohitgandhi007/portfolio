"use client";

import { useRef, useEffect } from "react";
import { gsap } from "@/lib/gsap";
import type { MagneticOptions } from "@/types/animation";

/**
 * Creative engineering hook for magnetic attraction effects on interactive elements.
 * Uses gsap.quickTo for high-performance 60/120fps tracking without layout thrashing.
 */
export function useMagnetic<T extends HTMLElement = HTMLElement>(
  options: MagneticOptions = {}
) {
  const { strength = 0.35, ease = "power2.out", duration = 0.6 } = options;
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const xTo = gsap.quickTo(element, "x", { duration, ease });
    const yTo = gsap.quickTo(element, "y", { duration, ease });

    const handleMouseMove = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;

      xTo(deltaX);
      yTo(deltaY);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [strength, ease, duration]);

  return ref;
}
