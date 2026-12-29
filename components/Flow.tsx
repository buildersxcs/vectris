"use client";
import { useEffect, useRef } from "react";
import { flows, type FlowName } from "@/lib/flows";
import { prefersStill, runStage } from "@/lib/stage";

const LINES = 54, POINTS = 120, PULSES = 14, TRAIL = 9;

/**
 * Line art that breathes, and reshapes itself when `name` changes. Lines swell and thin in folds, so the bundle
 * reads as a surface with light on it. Bright beads of power travel along it.
 */
export function Flow({ name }: { name: FlowName }) {
  const host = useRef<HTMLDivElement>(null);
  const want = useRef(name);
  const wake = useRef<() => void>(undefined);
  useEffect(() => { want.current = name; wake.current?.(); }, [name]);
  useEffect(() => {
    const canvas = document.createElement("canvas"), c = canvas.getContext("2d")!, still = prefersStill();
    const now = new Float32Array(LINES * POINTS);
    let from = now, shown = want.current, k = 1, w = 1, h = 1, color = "#000", drawn = false;
    const stage = runStage(host.current!, canvas, (width, height, dpr) => {
      w = width; h = height; canvas.width = w * dpr; canvas.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      color = getComputedStyle(host.current!).color;
    }, (time, dt) => {
      if (want.current !== shown) { shown = want.current; from = new Float32Array(now); k = still || !drawn ? 1 : 0; }
      drawn = true;
      k = Math.min(1, k + dt / 1.2);
      const e = 1 - (1 - k) ** 4, shape = flows[shown], X = (j: number) => (j / (POINTS - 1)) * w, Y = (n: number) => 4 + now[n] * (h - 8);
      for (let i = 0; i < LINES; i++) for (let j = 0; j < POINTS; j++) {
        const n = i * POINTS + j, y = shape(i / (LINES - 1), j / (POINTS - 1), time);
        now[n] = k < 1 ? from[n] + (y - from[n]) * e : y;
      }
      c.clearRect(0, 0, w, h); c.strokeStyle = color; c.lineJoin = "round";
      for (let i = 0; i < LINES; i++) {
        const fold = 0.5 + 0.5 * Math.sin((i / LINES) * Math.PI * 6 - time * 0.45);
        c.globalAlpha = 0.16 + 0.7 * fold ** 2; c.lineWidth = 0.7 + 1.7 * fold ** 2;
        c.beginPath();
        for (let j = 0; j < POINTS; j++) if (j) c.lineTo(X(j), Y(i * POINTS + j)); else c.moveTo(0, Y(i * POINTS));
        c.stroke();
      }
      // Beads: a bright head with smaller ones behind it.
      const big = Math.max(3.2, Math.min(6, w / 260));
      c.fillStyle = "#FFF8EE";
      for (let b = 0; b < PULSES; b++) {
        const i = (b * 23 + 5) % LINES, head = ((time * (0.055 + (b % 4) * 0.012) + (b * 0.618) % 1) % 1.12) * (POINTS - 1);
        for (let q = 0; q < TRAIL; q++) {
          const at = head - q * 1.15, j = Math.floor(at);
          if (j < 0 || j >= POINTS - 1) continue;
          const y0 = Y(i * POINTS + j), y1 = Y(i * POINTS + j + 1);
          c.globalAlpha = 1 - q / TRAIL; c.beginPath(); c.arc(X(at), y0 + (y1 - y0) * (at - j), big * (1 - q / TRAIL * 0.8), 0, 6.3); c.fill();
        }
      }
      c.globalAlpha = 1;
    });
    wake.current = stage.wake;
    return stage.stop;
  }, []);
  return <div ref={host} className="flow" />;
}
