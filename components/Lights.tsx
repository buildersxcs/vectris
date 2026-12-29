"use client";
import { useEffect, useRef } from "react";
import { facts } from "@/lib/content";
import { clamp, prefersStill, runStage } from "@/lib/stage";

const ALL = 563, GOAL = 300;

/** Every dot is a million people without electricity. Scrolling lights the 300 million that Mission 300 aims to reach. */
export function Lights() {
  const section = useRef<HTMLElement>(null);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const area = section.current!, canvas = document.createElement("canvas"), c = canvas.getContext("2d")!, still = prefersStill();
    const heat = new Float32Array(ALL), order = Array.from({ length: ALL }, (_, i) => (i * 229) % ALL);
    const mouse = { x: -999, y: -999 };
    let w = 1, h = 1, cols = 1, cell = 1;
    const stage = runStage(host.current!, canvas, (width, height, dpr) => {
      w = width; h = height; canvas.width = w * dpr; canvas.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = 1; while (Math.ceil(ALL / cols) * (w / cols) > h) cols++;
      cell = w / cols;
    }, (time, dt) => {
      const r = area.getBoundingClientRect(), lit = still ? GOAL : clamp((-r.top / (r.height - innerHeight) - 0.12) / 0.62) * GOAL;
      c.clearRect(0, 0, w, h);
      for (let i = 0; i < ALL; i++) {
        const x = ((i % cols) + 0.5) * cell, y = (Math.floor(i / cols) + 0.5) * cell, d = Math.hypot(x - mouse.x, y - mouse.y);
        const goal = Math.max(order[i] < lit ? 0.82 + 0.18 * Math.sin(time * 1.6 + i) : 0, Math.exp(-((d / (cell * 2.6)) ** 2)));
        heat[i] = still ? goal : heat[i] + (goal - heat[i]) * Math.min(1, dt * (goal > heat[i] ? 7 : 1.6));
        const k = heat[i];
        if (k > 0.05) { c.fillStyle = `rgba(217,140,70,${0.2 * k})`; c.beginPath(); c.arc(x, y, cell * 0.46 * k, 0, 7); c.fill(); }
        c.fillStyle = `rgb(${90 + 165 * k},${68 + 158 * k},${54 + 122 * k})`; c.beginPath(); c.arc(x, y, cell * (0.075 + 0.075 * k), 0, 7); c.fill();
      }
    });
    const move = (e: PointerEvent) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -999; };
    if (!still) { area.addEventListener("pointermove", move); area.addEventListener("pointerleave", leave); }
    return () => { area.removeEventListener("pointermove", move); area.removeEventListener("pointerleave", leave); stage.stop(); };
  }, []);
  return (
    <section ref={section} className="lights" aria-label="People without electricity">
      <div className="lights-pin">
        <div ref={host} className="lights-field" />
        <div className="wrap lights-text">
          <h2 className="display">{facts[0].value} people</h2>
          <p><i aria-hidden="true" />Each dot is a million people in Sub-Saharan Africa without electricity in 2024. <a href={facts[0].url}>{facts[0].source}</a></p>
          <p><i className="lit" aria-hidden="true" />The lit ones are the {facts[2].value} that Mission 300 aims to connect by 2030. <a href={facts[2].url}>{facts[2].source}</a></p>
        </div>
      </div>
    </section>
  );
}
