// A simple half-hourly energy balance for the demo site on the Technology and Home pages.
export type Weather = "clear" | "cloudy" | "storm";
export type Step = { hour: number; solar: number; load: number; battery: number; backup: number; spilled: number; soc: number };

export const SITE = { solarKw: 480, batteryKwh: 1200, batteryKw: 300, reserve: 0.1 };
const DT = 0.5;
const SUN: Record<Weather, number> = { clear: 0.82, cloudy: 0.46, storm: 0.16 };

const bump = (h: number, at: number, width: number) => Math.exp(-(((h - at) / width) ** 2));
const solarAt = (h: number, w: Weather) => SITE.solarKw * SUN[w] * Math.max(0, Math.sin(((h - 6) / 12) * Math.PI)) ** 1.2;
const loadAt = (h: number) => 42 + 38 * bump(h, 7.5, 1.6) + 45 * bump(h, 13, 4) + 105 * bump(h, 20, 2.3);

function runDay(weather: Weather, demand: number, startKwh: number): Step[] {
  let kwh = startKwh;
  return Array.from({ length: 48 }, (_, i) => {
    const hour = i * DT;
    const solar = hour >= 6 && hour <= 18 ? solarAt(hour, weather) : 0;
    const load = loadAt(hour) * demand;
    const gap = load - solar;
    const floor = SITE.batteryKwh * SITE.reserve;
    // Positive battery = discharging into the site, negative = charging.
    const battery =
      gap > 0
        ? Math.min(gap, SITE.batteryKw, (kwh - floor) / DT)
        : -Math.min(-gap, SITE.batteryKw, (SITE.batteryKwh - kwh) / DT);
    kwh -= battery * DT;
    const rest = gap - battery;
    return { hour, solar, load, battery, backup: Math.max(0, rest), spilled: Math.max(0, -rest), soc: kwh / SITE.batteryKwh };
  });
}

/** Solar used the moment it is made, rather than stored or spare. */
export const fromSun = (s: Step) => Math.min(s.solar, s.load);

/** Where the day's energy came from, in kWh. */
export const totals = (day: Step[]) => {
  const add = (f: (s: Step) => number) => day.reduce((sum, s) => sum + f(s) * DT, 0);
  return { load: add((s) => s.load), solar: add(fromSun), battery: add((s) => Math.max(0, s.battery)), backup: add((s) => s.backup) };
};

/** Repeats the same day until the battery starts where it ends, so the result does not depend on the starting charge. */
export function simulate(weather: Weather, demand: number): Step[] {
  let day = runDay(weather, demand, SITE.batteryKwh * 0.5);
  for (let i = 0; i < 6; i++) day = runDay(weather, demand, day[47].soc * SITE.batteryKwh);
  return day;
}

export type Source = "solar" | "battery" | "backup";
export type Moment = Record<Source, number> & { load: number; main: Source; soc: number; charging: boolean; full: boolean };

/** The same day told plainly, every half hour: where the power came from, and which source did most of the work. */
export const moments = (day: Step[]): Moment[] => day.map((s) => {
  const from = { solar: fromSun(s), battery: Math.max(0, s.battery), backup: s.backup };
  const main = (Object.keys(from) as Source[]).reduce((x, y) => (from[y] > from[x] ? y : x));
  return { ...from, load: s.load, main, soc: s.soc, charging: s.battery < -1, full: s.soc > 0.99 };
});
