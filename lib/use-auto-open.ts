"use client";

import { useEffect, useState } from "react";

/** How long the cover stays closed before the public card unfolds. */
export const FRONT_HOLD_MS = 2000;

export function useAutoOpen(delay = FRONT_HOLD_MS) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => {
      setOpen(true);
      setReady(true);
    }, reduced ? 0 : delay);
    return () => window.clearTimeout(timer);
  }, [delay]);

  return { open, setOpen, ready };
}
