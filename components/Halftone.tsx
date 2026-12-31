"use client";
import { useEffect, useRef } from "react";
import { prefersStill } from "@/lib/stage";

const REACH = 92, PUSH = 34;

/**
 * An illustration made of dots on a fixed grid. Each pixel of /dots/<name>.png says how big its dot is.
 * It stands still. Dots part around a cursor or finger, then settle back.
 */
export function Halftone({ name, alt = "", cell = 4.4, fit = "contain", className = "" }: { name: string; alt?: string; cell?: number; fit?: "contain" | "cover"; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = host.current!, canvas = document.createElement("canvas"), c = canvas.getContext("2d")!, still = prefersStill();
    const area = box.closest<HTMLElement>("[data-touch], section") ?? box;
    const img = new Image();
    let cols = 0, rows = 0, size = 1, left = 0, top = 0, w = 0, h = 0, raf = 0, last = 0, grown = still ? 1 : 0, seen = false;
    let r = new Float32Array(), ox = new Float32Array(), oy = new Float32Array();
    /** The part of the grid that is out of place: first column, first row, last column, last row. */
    let loose: number[] | null = null;
    const mouse = { x: 0, y: 0, on: false };

    const draw = (x0: number, y0: number, x1: number, y1: number) => {
      c.beginPath();
      for (let y = Math.max(0, y0); y <= Math.min(rows - 1, y1); y++) {
        // The picture builds from the ground up, once.
        const rise = grown >= 1 ? 1 : Math.min(1, Math.max(0, grown * 2 - (1 - y / rows)));
        for (let x = Math.max(0, x0); x <= Math.min(cols - 1, x1); x++) {
          const i = y * cols + x, q = r[i] * rise;
          if (q < 0.22) continue;
          const X = left + (x + 0.5) * size + ox[i], Y = top + (y + 0.5) * size + oy[i];
          c.moveTo(X + q, Y); c.arc(X, Y, q, 0, 6.3);
        }
      }
      c.fill();
    };
    const all = () => { c.clearRect(0, 0, w, h); draw(0, 0, cols, rows); };

    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (grown < 1) { grown = Math.min(1, grown + dt / 0.9); all(); raf = requestAnimationFrame(frame); return; }
      const near = mouse.on ? [(mouse.x - left - REACH) / size, (mouse.y - top - REACH) / size, (mouse.x - left + REACH) / size, (mouse.y - top + REACH) / size].map(Math.round) : null;
      const b = near && loose ? [Math.min(near[0], loose[0]), Math.min(near[1], loose[1]), Math.max(near[2], loose[2]), Math.max(near[3], loose[3])] : near ?? loose;
      if (!b) return;
      const k = 1 - Math.exp(-dt * 9);
      let moving = false, n0 = 1e9, n1 = 1e9, n2 = -1, n3 = -1;
      for (let y = Math.max(0, b[1]); y <= Math.min(rows - 1, b[3]); y++) for (let x = Math.max(0, b[0]); x <= Math.min(cols - 1, b[2]); x++) {
        const i = y * cols + x;
        if (!r[i]) continue;
        const dx = left + (x + 0.5) * size - mouse.x, dy = top + (y + 0.5) * size - mouse.y, d = Math.hypot(dx, dy) || 1;
        const push = mouse.on && d < REACH ? PUSH * (1 - d / REACH) ** 2 * (0.55 + ((i * 7919) % 97) / 97) : 0;
        const tx = (dx / d) * push - ox[i], ty = (dy / d) * push - oy[i];
        ox[i] += tx * k; oy[i] += ty * k;
        if (Math.abs(tx) + Math.abs(ty) > 0.08) moving = true;
        if (Math.abs(ox[i]) + Math.abs(oy[i]) > 0.08) { n0 = Math.min(n0, x); n1 = Math.min(n1, y); n2 = Math.max(n2, x); n3 = Math.max(n3, y); } else ox[i] = oy[i] = 0;
      }
      loose = n2 < 0 ? null : [n0, n1, n2, n3];
      // Repaint only what moved. The margin is the furthest a dot can travel.
      const m = PUSH * 1.6 + size, X = left + b[0] * size - m, Y = top + b[1] * size - m, W = (b[2] - b[0] + 1) * size + m * 2, H = (b[3] - b[1] + 1) * size + m * 2, g = Math.ceil((m * 2) / size);
      c.save(); c.beginPath(); c.rect(X, Y, W, H); c.clip(); c.clearRect(X, Y, W, H); draw(b[0] - g, b[1] - g, b[2] + g, b[3] + g); c.restore();
      if (moving) raf = requestAnimationFrame(frame);
    };
    const wake = () => { if (!raf && seen && cols) { last = performance.now(); raf = requestAnimationFrame(frame); } };

    const build = () => {
      w = box.clientWidth; h = box.clientHeight;
      if (!w || !h || !img.naturalWidth) return;
      const dpr = Math.min(2, devicePixelRatio || 1), scale = Math[fit === "cover" ? "max" : "min"](w / img.naturalWidth, h / img.naturalHeight);
      const wide = img.naturalWidth * scale, tall = img.naturalHeight * scale;
      // Small screens get a finer grid, so the picture still reads.
      cols = Math.min(img.naturalWidth, Math.round(wide / (w < 480 ? Math.min(cell, 3.1) : cell))); rows = Math.round((cols * tall) / wide);
      size = wide / cols; left = (w - wide) / 2; top = (h - tall) / 2;
      canvas.width = w * dpr; canvas.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.fillStyle = getComputedStyle(box).color;
      const small = document.createElement("canvas"), s = small.getContext("2d", { willReadFrequently: true })!;
      small.width = cols; small.height = rows; s.imageSmoothingQuality = "high"; s.drawImage(img, 0, 0, cols, rows);
      const px = s.getImageData(0, 0, cols, rows).data;
      r = Float32Array.from({ length: cols * rows }, (_, i) => (px[i * 4] / 255) ** 0.6 * size * 0.54);
      ox = new Float32Array(cols * rows); oy = new Float32Array(cols * rows); loose = null;
      if (grown >= 1) all(); else wake();
    };
    const ro = new ResizeObserver(build);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); });
    // Pictures load one screen ahead: ready on arrival, without all of them slowing the first view.
    const ahead = new IntersectionObserver(([e]) => { if (e.isIntersecting) { ahead.disconnect(); img.src = `/dots/${name}.png`; } }, { rootMargin: "100%" });
    const move = (e: PointerEvent) => { const b = box.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.on = mouse.x > -REACH && mouse.y > -REACH && mouse.x < w + REACH && mouse.y < h + REACH; wake(); };
    const leave = () => { mouse.on = false; wake(); };
    box.append(canvas);
    img.onload = () => { ro.observe(box); io.observe(box); };
    ahead.observe(box);
    const events = [["pointermove", move], ["pointerdown", move], ["pointerleave", leave], ["pointerup", (e: PointerEvent) => { if (e.pointerType !== "mouse") leave(); }], ["pointercancel", leave]] as [string, EventListener][];
    if (!still) events.forEach(([k, f]) => area.addEventListener(k, f, { passive: true }));
    return () => { img.onload = null; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ahead.disconnect(); events.forEach(([k, f]) => area.removeEventListener(k, f)); canvas.remove(); };
  }, [name, cell, fit]);
  return <div ref={host} className={`halftone ${className}`} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true} />;
}
