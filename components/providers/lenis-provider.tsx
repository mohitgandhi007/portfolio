"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import Lenis, { type ScrollToOptions } from "lenis";
import { defaultLenisOptions } from "@/lib/lenis";
import { syncLenisWithGSAP } from "@/animations/gsap-registry";

export interface LenisContextType {
  lenis: Lenis | null;
  scrollTo: (
    target: string | number | HTMLElement,
    options?: ScrollToOptions
  ) => void;
  stop: () => void;
  start: () => void;
  resize: () => void;
}

const LenisContext = createContext<LenisContextType>({
  lenis: null,
  scrollTo: () => {},
  stop: () => {},
  start: () => {},
  resize: () => {},
});

export function LenisProvider({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // 1. Maintain smooth browser history scroll restoration
    if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    // 2. Initialize Lenis with Apple-calibrated options
    const lenisInstance = new Lenis(defaultLenisOptions);
    lenisRef.current = lenisInstance;
    setLenis(lenisInstance);

    // 3. Synchronize with GSAP ticker loop and ScrollTrigger
    const cleanupGSAP = syncLenisWithGSAP(lenisInstance);

    // 4. Handle history back/forward (popstate) gracefully without jumps
    const handlePopState = () => {
      lenisInstance.resize();
    };
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      cleanupGSAP();
      lenisInstance.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  const scrollTo = useCallback(
    (
      target: string | number | HTMLElement,
      options?: ScrollToOptions
    ) => {
      lenisRef.current?.scrollTo(target, options);
    },
    []
  );

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  return (
    <LenisContext.Provider value={{ lenis, scrollTo, stop, start, resize }}>
      {children}
    </LenisContext.Provider>
  );
}

export function useLenisContext() {
  return useContext(LenisContext);
}
