/** Shared switch behind the "Pause motion" button. */
export const motion = { paused: false };
export const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

/** Each step draws fewer pixels. A device that keeps missing frames moves along one step. */
const DETAIL = [1, 0.75, 0.5];
/** Which step to use, given the average milliseconds between recent frames. */
export const nextDetail = (step: number, ms: number) => (ms > 26 ? Math.min(DETAIL.length - 1, step + 1) : step);

/** Sizes a canvas to its host and calls `frame` only while it is on screen. Returns a cleanup. */
export function runStage(host: HTMLElement, canvas: HTMLCanvasElement, resize: (w: number, h: number, dpr: number) => void, frame: (time: number, dt: number) => void) {
  const still = prefersStill();
  let raf = 0, visible = false, last = 0, time = still ? 8 : 0, sized = false, detail = 0, spent = 0, frames = 0;
  const fit = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    resize(width, height, Math.min(2, devicePixelRatio || 1) * DETAIL[detail]); sized = true;
  };
  const loop = (now: number) => {
    raf = 0;
    if (!visible || !sized) return;
    const gap = now - last, dt = Math.min(0.05, Math.max(0, gap / 1000));
    last = now;
    // A long gap is a hidden tab, not a slow device.
    if (gap < 250) { spent += gap; frames++; }
    if (frames === 45) { const next = nextDetail(detail, spent / frames); if (next !== detail) { detail = next; fit(); } spent = frames = 0; }
    if (!motion.paused && !still) time += dt;
    frame(time, dt);
    if (!still) raf = requestAnimationFrame(loop);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
  const ro = new ResizeObserver(() => {
    fit(); if (sized) wake();
  });
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { last = performance.now(); wake(); } }, { rootMargin: "100px" });
  canvas.setAttribute("aria-hidden", "true");
  host.append(canvas); ro.observe(host); io.observe(host);
  return { wake, stop: () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.remove(); } };
}
