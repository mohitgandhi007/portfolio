"use client";

import { useLenisContext } from "@/components/providers/lenis-provider";

export function useLenis() {
  return useLenisContext();
}
