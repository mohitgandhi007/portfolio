/**
 * SSR-safe DOM Utilities
 */

export const isBrowser = typeof window !== "undefined";

export function getOffsetTop(element: HTMLElement | null): number {
  if (!element || !isBrowser) return 0;
  let offsetTop = 0;
  let current: HTMLElement | null = element;
  while (current) {
    offsetTop += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return offsetTop;
}

export function getViewportDimensions(): { width: number; height: number } {
  if (!isBrowser) return { width: 0, height: 0 };
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  };
}
