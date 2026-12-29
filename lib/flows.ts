/**
 * Bundles of lines that show what each service does with power.
 * `u` picks the line, `t` runs left to right, both 0 to 1. `s` is time in seconds: the shape itself breathes.
 */
const ease = (t: number) => t * t * (3 - 2 * t);
const step = (t: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (t - a) / (b - a))));
const swap = [0.36, 0.7, 0.02]; // where each third of the bundle lands
const { sin, exp, PI } = Math;

export const flows = {
  /** One sun, many panels. */ gather: (u: number, t: number, s = 0) => 0.5 + (u - 0.5) * (0.02 + 0.9 * step(t, 0.05, 0.75)) + 0.035 * sin(t * 7 - s * 0.9 + u * 3) * step(t, 0.2, 0.8),
  /** Filled by day, held, then released. */ hold: (u: number, t: number, s = 0) => 0.5 + (u - 0.5) * (0.08 + (0.8 + 0.1 * sin(s * 0.7)) * (step(t, 0.1, 0.4) - step(t, 0.6, 0.9))) + 0.03 * sin(t * 9 - s * 0.8) * sin(u * PI),
  /** Neighbours trading places. */ share: (u: number, t: number, s = 0) => { const k = Math.min(2, Math.floor(u * 3)); return 0.04 + 0.92 * (u + (swap[k] + (u - k / 3) * 0.84 - u) * step(t, 0.25, 0.75)) + 0.035 * sin(t * 6 + k * 2.1 - s * 0.7); },
  /** Hung between towers. */ carry: (u: number, t: number, s = 0) => { const q = (t * 2.5 + 0.25) % 1; return 0.05 + u * 0.62 + (0.25 + 0.035 * sin(s * 0.9 + u * 2.4)) * (1 - (2 * q - 1) ** 2); },
  /** Counted, one step at a time. */ count: (u: number, t: number, s = 0) => 0.04 + 0.7 * u + 0.22 * (1 - (step(t, 0.12, 0.22) + step(t, 0.36, 0.46) + step(t, 0.58, 0.68) + step(t, 0.8, 0.9)) / 4) + 0.03 * sin(s * 0.8 - t * 5 + u * 2),
  /** A pulse, watched. */ watch: (u: number, t: number, s = 0) => 0.5 + (u - 0.5) * 0.7 + 0.14 * sin(t * 15 + u * 1.4 - s * 1.3) * exp(-(((t - 0.5 - 0.16 * sin(s * 0.3)) / 0.24) ** 2)),
};
export type FlowName = keyof typeof flows;
