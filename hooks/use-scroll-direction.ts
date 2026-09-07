"use client";

import { useState, useEffect, useRef } from "react";
import { useLenis } from "./use-lenis";

interface ScrollDirectionState {
  scrollY: number;
  direction: "up" | "down" | null;
  isPastThreshold: boolean;
  isVisible: boolean;
}

interface UseScrollDirectionOptions {
  threshold?: number; // Scroll distance past hero to activate (default: 100px)
  deltaThreshold?: number; // Minimum delta to flip direction (default: 6px)
}

/**
 * Hook to track scroll position, direction, and navigation visibility.
 * - Hidden initially at top of page (scrollY < threshold)
 * - Fades/glides in when scrolling up past threshold
 * - Slides up and hides when scrolling down past threshold
 * - Integrates with Lenis scroll listener with passive fallback
 */
export function useScrollDirection({
  threshold = 100,
  deltaThreshold = 6,
}: UseScrollDirectionOptions = {}): ScrollDirectionState {
  const { lenis } = useLenis();
  const [scrollState, setScrollState] = useState<ScrollDirectionState>({
    scrollY: 0,
    direction: null,
    isPastThreshold: false,
    isVisible: false,
  });

  const lastScrollY = useRef(0);
  const accumulatedDelta = useRef(0);

  useEffect(() => {
    const handleScroll = (currentY: number) => {
      const delta = currentY - lastScrollY.current;
      accumulatedDelta.current += delta;

      let newDirection: "up" | "down" | null = null;
      if (Math.abs(accumulatedDelta.current) >= deltaThreshold) {
        newDirection = accumulatedDelta.current > 0 ? "down" : "up";
        accumulatedDelta.current = 0;
      }

      const isPast = currentY > threshold;
      lastScrollY.current = currentY;

      setScrollState((prev) => {
        const resolvedDirection = newDirection ?? prev.direction;
        let resolvedVisible = prev.isVisible;

        if (!isPast) {
          resolvedVisible = false;
        } else if (newDirection === "up") {
          resolvedVisible = true;
        } else if (newDirection === "down") {
          resolvedVisible = false;
        }

        if (
          prev.scrollY === currentY &&
          prev.direction === resolvedDirection &&
          prev.isPastThreshold === isPast &&
          prev.isVisible === resolvedVisible
        ) {
          return prev;
        }

        return {
          scrollY: currentY,
          direction: resolvedDirection,
          isPastThreshold: isPast,
          isVisible: resolvedVisible,
        };
      });
    };

    if (lenis) {
      const unsubscribe = lenis.on("scroll", (e) => {
        handleScroll(e.scroll);
      });
      return () => {
        unsubscribe();
      };
    } else {
      const onWindowScroll = () => {
        handleScroll(window.scrollY);
      };
      window.addEventListener("scroll", onWindowScroll, { passive: true });
      return () => {
        window.removeEventListener("scroll", onWindowScroll);
      };
    }
  }, [lenis, threshold, deltaThreshold, scrollState.direction]);

  return scrollState;
}
