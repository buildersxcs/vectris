"use client";
import { useEffect, useRef, useState } from "react";
import { clamp } from "@/lib/stage";

/** Splits a tall pinned section into `count` steps and says which one the reader has scrolled to. */
export function useSteps(count: number) {
  const [at, setAt] = useState(0);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    // Held here because React clears the ref before the last scroll event arrives.
    const el = section.current!;
    let before = -1;
    const read = () => {
      const r = el.getBoundingClientRect(), n = Math.min(count - 1, Math.floor(clamp(-r.top / (r.height - innerHeight)) * count));
      if (n !== before) setAt(before = n);
    };
    read(); addEventListener("scroll", read, { passive: true }); addEventListener("resize", read);
    return () => { removeEventListener("scroll", read); removeEventListener("resize", read); };
  }, [count]);
  /** Scrolls to the middle of a step's stretch, so the page and the list always agree. */
  const go = (i: number) => {
    const el = section.current!;
    scrollTo({ top: el.offsetTop + ((i + 0.5) / count) * (el.offsetHeight - innerHeight), behavior: "instant" });
  };
  return { at, section, go };
}
