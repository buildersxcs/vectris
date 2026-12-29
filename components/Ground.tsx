"use client";
import { useEffect, useRef } from "react";
import { createGround, type PresetName } from "@/lib/ground";

/** The living gradient. `field` sets how visible the dot grid is. The dots start scattered, then settle into place. */
export function Ground({ preset, field = 0, className = "" }: { preset: PresetName; field?: number; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let t = 0;
    const stop = createGround(host.current!, { from: preset, field, onFrame(p, dt) { t = Math.min(1, t + dt / 2.6); p.align = 1 - (1 - t) ** 3; } });
    return () => stop?.();
  }, [preset, field]);
  return <div ref={host} className={`ground ground-${preset} ${className}`} />;
}
