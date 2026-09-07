"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export type CursorMode =
  | "default"
  | "button"
  | "link"
  | "image"
  | "project"
  | "text"
  | "hidden";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const [cursorMode, setCursorMode] = useState<CursorMode>("default");
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouchOrReducedMotion, setIsTouchOrReducedMotion] = useState(false);

  useEffect(() => {
    // 1. Touch device & Reduced Motion Guards
    const isTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(hover: none)").matches ||
      "ontouchstart" in window;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isTouch || prefersReducedMotion) {
      setIsTouchOrReducedMotion(true);
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Center coordinates on the cursor tip
    gsap.set([dot, ring], {
      xPercent: -50,
      yPercent: -50,
      transformOrigin: "center center",
      force3D: true,
    });

    // 2. High-Performance 120 FPS GSAP quickTo setters
    // Dot: 0.04s instant response (never feels delayed)
    const dotX = gsap.quickTo(dot, "x", { duration: 0.04, ease: "power3" });
    const dotY = gsap.quickTo(dot, "y", { duration: 0.04, ease: "power3" });

    // Ring: 0.22s spring interpolation (smooth inertia)
    const ringX = gsap.quickTo(ring, "x", { duration: 0.22, ease: "power2.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.22, ease: "power2.out" });

    let isFirstMove = true;

    // 3. Pointermove Handler
    const handlePointerMove = (e: PointerEvent) => {
      // Discard touch pointers immediately
      if (e.pointerType === "touch") {
        setIsTouchOrReducedMotion(true);
        return;
      }

      const clientX = e.clientX;
      const clientY = e.clientY;

      if (isFirstMove) {
        isFirstMove = false;
        setIsVisible(true);
        document.documentElement.classList.add("has-custom-cursor");
        gsap.set(dot, { x: clientX, y: clientY });
        gsap.set(ring, { x: clientX, y: clientY });
      }

      // Dot follows mouse tip with zero perceptible delay
      dotX(clientX);
      dotY(clientY);

      // Target element inspection for state morphing & magnetic attraction
      const target = e.target as HTMLElement | null;
      if (!target) {
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Check form inputs & textareas -> yield to native caret
      if (target.closest("input, textarea, select, [contenteditable='true']")) {
        setCursorMode("hidden");
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Check active text selection
      const selection = window.getSelection();
      const isSelectingText = Boolean(
        selection && selection.toString().trim().length > 0
      );

      if (isSelectingText) {
        setCursorMode("text");
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Priority 1: Interactive Buttons & CTAs
      const buttonEl = target.closest<HTMLElement>(
        "[data-cursor='button'], button, [role='button']"
      );
      if (buttonEl) {
        setCursorMode("button");
        const rect = buttonEl.getBoundingClientRect();
        const bx = rect.left + rect.width / 2;
        const by = rect.top + rect.height / 2;
        // Subtle magnetic pull toward button center
        const pullX = (bx - clientX) * 0.24;
        const pullY = (by - clientY) * 0.24;
        ringX(clientX + pullX);
        ringY(clientY + pullY);
        return;
      }

      // Priority 2: Links
      const linkEl = target.closest<HTMLElement>("[data-cursor='link'], a");
      if (linkEl) {
        setCursorMode("link");
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Priority 3: Project Cards (Magnetic attraction)
      const projectCard = target.closest<HTMLElement>(
        "[data-cursor='project'], article"
      );
      if (projectCard) {
        setCursorMode("project");
        // Check if cursor is near the CTA pill in the project card
        const ctaPill = projectCard.querySelector<HTMLElement>(
          "[data-project-cta='true'], [data-cursor='button']"
        );
        if (ctaPill) {
          const ctaRect = ctaPill.getBoundingClientRect();
          const ctaX = ctaRect.left + ctaRect.width / 2;
          const ctaY = ctaRect.top + ctaRect.height / 2;
          const distToCta = Math.hypot(clientX - ctaX, clientY - ctaY);
          if (distToCta < 140) {
            // Stronger magnetic pull toward the CTA pill
            const pullX = (ctaX - clientX) * 0.32;
            const pullY = (ctaY - clientY) * 0.32;
            ringX(clientX + pullX);
            ringY(clientY + pullY);
            return;
          }
        }

        // Ambient magnetic attraction toward card center
        const cardRect = projectCard.getBoundingClientRect();
        const cx = cardRect.left + cardRect.width / 2;
        const cy = cardRect.top + cardRect.height / 2;
        const pullX = (cx - clientX) * 0.12;
        const pullY = (cy - clientY) * 0.12;
        ringX(clientX + pullX);
        ringY(clientY + pullY);
        return;
      }

      // Priority 4: Images
      const imageEl = target.closest<HTMLElement>(
        "[data-cursor='image'], img, picture"
      );
      if (imageEl) {
        setCursorMode("image");
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Priority 5: Text
      const textEl = target.closest<HTMLElement>(
        "p, h1, h2, h3, h4, h5, h6, blockquote, li, [data-cursor='text']"
      );
      if (textEl) {
        setCursorMode("text");
        ringX(clientX);
        ringY(clientY);
        return;
      }

      // Default state
      setCursorMode("default");
      ringX(clientX);
      ringY(clientY);
    };

    // 4. Click interactions
    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch") {
        setIsClicking(true);
      }
    };

    const handlePointerUp = () => {
      setIsClicking(false);
    };

    // 5. Window boundary detection
    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // 6. Keyboard accessibility: user presses Tab -> reveal native cursor, hide custom cursor
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        document.documentElement.classList.remove("has-custom-cursor");
        setIsVisible(false);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (isTouchOrReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="custom-cursor-node pointer-events-none fixed inset-0 z-[9999] overflow-hidden select-none"
    >
      {/* 1. Small White Dot: Animate ONLY transform and opacity */}
      <div
        ref={dotRef}
        className={`pointer-events-none fixed top-0 left-0 z-[10000] w-[6px] h-[6px] rounded-full bg-white will-change-transform select-none transition-[transform,opacity] duration-200 ease-out ${
          !isVisible ||
          cursorMode === "project" ||
          cursorMode === "text" ||
          cursorMode === "hidden"
            ? "opacity-0 scale-0"
            : cursorMode === "button" || cursorMode === "link"
            ? "scale-[0.7] opacity-90"
            : cursorMode === "image"
            ? "scale-[0.5] opacity-60"
            : "scale-100 opacity-100 shadow-[0_0_6px_rgba(255,255,255,0.8)]"
        } ${isClicking ? "scale-125" : ""}`}
      />

      {/* 2. Outer Ring: Animate ONLY transform and opacity (via GPU scale) */}
      <div
        ref={ringRef}
        className={`pointer-events-none fixed top-0 left-0 z-[9999] w-[48px] h-[48px] rounded-full flex items-center justify-center will-change-transform select-none transition-[transform,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          !isVisible || cursorMode === "hidden"
            ? "opacity-0 scale-50"
            : cursorMode === "button"
            ? "scale-100 border border-white/80 bg-white/[0.08] backdrop-blur-[2px]"
            : cursorMode === "link"
            ? "scale-[0.875] border border-white/60 bg-white/[0.05]"
            : cursorMode === "image"
            ? "scale-[1.17] border border-white/50 bg-white/[0.06] backdrop-blur-[2px]"
            : cursorMode === "project"
            ? "scale-[1.58] border border-white/50 bg-white/[0.1] backdrop-blur-[4px] shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
            : cursorMode === "text"
            ? "scale-100 border-0 bg-transparent"
            : "scale-[0.75] border border-white/40 bg-transparent"
        } ${isClicking ? "brightness-125" : ""}`}
      >
        {/* Project View Label */}
        {cursorMode === "project" && (
          <span className="text-[8px] font-mono font-semibold tracking-widest text-white uppercase select-none">
            VIEW
          </span>
        )}

        {/* Text Mode Slender Indicator Bar (Opacity reveal) */}
        {cursorMode === "text" && (
          <div className="w-[2.5px] h-[22px] rounded-[2px] bg-white/85 shadow-[0_0_4px_rgba(255,255,255,0.6)]" />
        )}
      </div>
    </div>
  );
}
