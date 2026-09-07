"use client";

import { useEffect, useRef, type DependencyList } from "react";
import { gsap, getGSAP } from "@/lib/gsap";

/**
 * Reusable hook for GSAP animations and ScrollTriggers with automatic lifecycle cleanup.
 * Scopes animations to the returned ref and calls ctx.revert() on unmount.
 */
export function useScrollTrigger<T extends HTMLElement = HTMLDivElement>(
  callback: (context: gsap.Context) => void,
  dependencies: DependencyList = []
) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    getGSAP();

    const ctx = gsap.context(() => {
      callback(ctx);
    }, ref);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return ref;
}
