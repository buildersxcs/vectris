"use client";
import { useEffect, useRef } from "react";
import { process } from "@/lib/content";
import { clamp, prefersStill, runStage } from "@/lib/stage";
import { useSteps } from "./useSteps";
import { Words } from "./Words";

const COLS = 480, BARK = [42, 26, 17], CHALK = [244, 242, 241];
/** For each step: how much is sketched, paid for, built, and how dark it is outside. */
const LOOK = [[0, 0, 0, 0], [1, 0, 0, 0], [1, 1, 0, 0], [1, 1, 1, 0], [1, 1, 1, 1]];
/** Seconds each of those takes to arrive. Building is the slow one. */
const PACE = [0.6, 0.6, 1.8, 0.9];
const TONES = ["tone-blush", "tone-rain", "tone-sand", "tone-lichen", "moss"];
/** Labels for each step, placed on the picture in percent. */
type Pins = [x: number, y: number, text: string][][];
const PINS: Pins = [
  [[33, 42, "Open ground"], [55, 43, "Homes and shops"]],
  [[33, 31, "Solar goes here"], [43, 38, "Battery here"]],
  [[33, 31, "Buy it outright"], [50, 43, "Or pay for the power"]],
  [[33, 31, "Solar first"], [43, 38, "Then storage"], [58, 30, "Then the lines"]],
  [[43, 34, "Filled by day"], [55, 43, "Lights on all night"]],
];
/** Phones get their own tall drawing: homes above, solar field and battery below. */
const TALL_PINS: Pins = [
  [[10, 13, "Homes and shops"], [30, 66, "Open ground"]],
  [[30, 61, "Solar goes here"], [66, 74, "Battery here"]],
  [[30, 61, "Buy it outright"], [10, 13, "Or pay for the power"]],
  [[30, 61, "Solar first"], [66, 74, "Then storage"], [48, 13, "Then the lines"]],
  [[66, 74, "Filled by day"], [10, 13, "Lights on all night"]],
];
const load = (name: string) => new Promise<HTMLImageElement>((done, fail) => { const i = new Image(); i.onload = () => done(i); i.onerror = fail; i.src = `/dots/${name}.png`; });

/** One place in dots: surveyed, sketched, paid for, built part by part, then lit when night falls. */
function Place({ step, name, dot }: { step: number; name: string; dot: number }) {
  const host = useRef<HTMLDivElement>(null);
  const want = useRef(step);
  const wake = useRef<() => void>(undefined);
  useEffect(() => { want.current = step; wake.current?.(); }, [step]);
  useEffect(() => {
    const box = host.current!, base = document.createElement("canvas"), c = base.getContext("2d")!, over = document.createElement("canvas"), o = over.getContext("2d")!, still = prefersStill();
    let pics: HTMLImageElement[] = [], cols = 0, rows = 0, size = 1, w = 0, h = 0, dirty = true, gone = false, asked = false;
    /** before, after, after at night, windows, and which part a dot belongs to (0 none, then solar, battery, lines). */
    let before = new Float32Array(), after = before, night = before, lamps = before, part = before;
    const now = [0, 0, 0, 0];

    const paint = () => {
      const [plan, paid, built, dark] = now;
      const ink = BARK.map((v, i) => Math.round(v + (CHALK[i] - v) * dark)).join();
      const windows: number[] = [];
      c.clearRect(0, 0, w, h); c.fillStyle = `rgb(${ink})`; c.beginPath();
      for (let i = 0; i < before.length; i++) {
        const x = i % cols, y = (i - x) / cols, kind = part[i];
        let v = before[i];
        if (kind) {
          // Each part starts after the one before it, and spreads from left to right.
          const start = kind > 0.9 ? 0.6 : kind > 0.5 ? 0.42 : 0, up = clamp((built - start - (x / cols) * (kind > 0.9 ? 0.18 : 0.3)) / 0.16);
          const sketch = Math.max(plan * 0.32, (x + y) % 2 ? 0 : paid * 0.85) * after[i];
          v = Math.max(v + (after[i] - v) * up, sketch * (1 - up));
        } else v += (after[i] - v) * clamp(built * 2 - 1);
        v += (night[i] - v) * dark;
        if (dark > 0 && lamps[i] > 0.35) { windows.push(X(x), Y(y)); if (dark > 0.5) continue; }
        // The ground itself: a sparse grid that ties the picture together.
        if (y > rows * 0.12 && x % 4 === 0 && y % 4 === 0) v = Math.max(v, 0.2);
        const r = v * size * 0.54;
        if (r < 0.2) continue;
        c.moveTo(X(x) + r, Y(y)); c.arc(X(x), Y(y), r, 0, 6.3);
      }
      c.fill();
      if (windows.length) { const r = size * 0.62 * dark; c.fillStyle = "#FFC76E"; c.beginPath(); for (let i = 0; i < windows.length; i += 2) { c.moveTo(windows[i] + r, windows[i + 1]); c.arc(windows[i], windows[i + 1], r, 0, 6.3); } c.fill(); }
    };
    const X = (x: number) => (x + 0.5) * size, Y = (y: number) => (y + 0.5) * size;

    const build = (width: number, height: number, dpr: number) => {
      w = width; h = height;
      const d = Math.min(1.5, dpr);
      for (const cv of [base, over]) { cv.width = w * d; cv.height = h * d; }
      for (const x of [c, o]) x.setTransform(d, 0, 0, d, 0, 0);
      // Only the drawing on show has a size, so only that one is fetched.
      if (!asked) { asked = true; Promise.all([name, `${name}-parts`].map(load)).then((p) => { if (gone) return; pics = p; build(w, h, dpr); stage.wake(); }, () => { /* the words still tell the whole story */ }); }
      if (!pics.length) return;
      cols = Math.min(COLS, pics[0].naturalWidth, Math.round(w / dot)); rows = Math.round((cols * pics[0].naturalHeight) / pics[0].naturalWidth); size = w / cols;
      const small = document.createElement("canvas"), s = small.getContext("2d", { willReadFrequently: true })!;
      small.width = cols; small.height = rows; s.imageSmoothingQuality = "high";
      const read = (p: HTMLImageElement, smooth: boolean) => { s.imageSmoothingEnabled = smooth; s.drawImage(p, 0, 0, cols, rows); const px = s.getImageData(0, 0, cols, rows).data; return (ch: number, pow = 1) => Float32Array.from({ length: cols * rows }, (_, i) => (px[i * 4 + ch] / 255) ** pow); };
      const site = read(pics[0], true), parts = read(pics[1], false);
      before = site(0, 0.6); after = site(1, 0.6); night = site(2, 0.6); lamps = parts(0); part = parts(1);
      dirty = true;
    };
    const stage = runStage(box, over, build, (time, dt) => {
      if (!cols) return;
      LOOK[want.current].forEach((to, i) => {
        if (now[i] === to) return;
        const move = still ? 1 : dt / PACE[i];
        now[i] = to > now[i] ? Math.min(to, now[i] + move) : Math.max(to, now[i] - move * 1.6); dirty = true;
      });
      if (dirty) { paint(); dirty = false; }
      o.clearRect(0, 0, w, h);
      // Surveying: a line of light passes over the homes. Running: power passes along the wires.
      const survey = want.current === 0, run = want.current === 4 && now[3] > 0.6;
      if (still || (!survey && !run)) return;
      o.fillStyle = survey ? "#B4532A" : "#FFC76E"; o.beginPath();
      const span = cols * (survey ? 1.15 : 0.32), head = (time * cols * (survey ? 0.16 : 0.1)) % span;
      for (let first = head; first < cols + 14; first += span) for (let x = Math.max(0, Math.floor(first - 12)); x <= Math.min(cols - 1, first); x++) for (let y = 0; y < rows; y++) {
        const i = y * cols + x, v = survey ? before[i] : part[i] > 0.9 ? 1 : 0;
        if (v < 0.12) continue;
        const r = size * (survey ? 0.6 : 0.75) * (1 - (first - x) / 13) * Math.min(1, v + 0.2);
        o.moveTo(X(x) + r, Y(y)); o.arc(X(x), Y(y), r, 0, 6.3);
      }
      o.fill();
    });
    wake.current = stage.wake;
    base.setAttribute("aria-hidden", "true"); box.prepend(base);
    return () => { gone = true; stage.stop(); base.remove(); };
  }, [name, dot]);
  return <div ref={host} className="place-art" role="img" aria-label="A town of homes and trees. Solar panels, a battery and power lines are sketched, then built, and then the windows light up at night." />;
}

export function Growth() {
  const { at, section, go } = useSteps(process.length);
  const p = process[at];
  return (
    <section ref={section} className={`growth ${TONES[at]}`} aria-label="How a project grows">
      <div className="growth-pin">
        {([["wide", "site", 3.4, PINS], ["tall", "sitem", 2.2, TALL_PINS]] as const).map(([size, name, dot, pins]) => (
          <div key={size} className={`place place-${size}`}>
            <Place step={at} name={name} dot={dot} />
            <div key={at} className="pins" aria-hidden="true">{pins[at].map(([x, y, text]) => <span key={text} style={{ left: `${x}%`, top: `${y}%` }}><b>{text}</b></span>)}</div>
          </div>
        ))}
        <div className="wrap growth-in">
          <h2 className="title"><Words>How a project grows</Words></h2>
          <div className="growth-foot">
            <div key={p.name} className="growth-text"><h3>{p.name}</h3><p>{p.text}</p><p className="growth-time">{p.time}</p></div>
            <ol className="growth-steps">{process.map((x, i) => <li key={x.name}><button aria-current={i === at ? "step" : undefined} className={i <= at ? "done" : ""} onClick={() => go(i)}>{x.name}</button></li>)}</ol>
          </div>
        </div>
      </div>
    </section>
  );
}
