"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { moments, simulate, totals, type Moment, type Source, type Weather } from "@/lib/dispatch";
import { prefersStill } from "@/lib/stage";

const HALVES = 48, TALL = 15;
const order: Source[] = ["solar", "battery", "backup"];
const clock = (i: number) => { const h = Math.floor(i / 2), m = i % 2 ? ":30" : ""; return h === 0 && !m ? "Midnight" : h === 12 && !m ? "Noon" : `${h % 12 || 12}${m} ${h < 12 ? "am" : "pm"}`; };
const weathers: [Weather, string][] = [["clear", "Sunny"], ["cloudy", "Cloudy"], ["storm", "Stormy"]];
const uses: [number, string][] = [[0.75, "Light"], [1, "Normal"], [1.4, "Heavy"]];

/** The sky through one day. Every colour stays dark enough for light text. */
const SKY: [hour: number, color: string][] = [[0, "#0D1513"], [5, "#16211F"], [6.5, "#74452B"], [8.5, "#4F6468"], [12, "#41697C"], [16, "#50666A"], [18, "#874B2B"], [19.5, "#3B292C"], [21, "#111A1B"], [24, "#0D1513"]];
const sky = (h: number) => { const n = Math.max(1, SKY.findIndex(([at]) => at > h)), [a, from] = SKY[n - 1], [b, to] = SKY[n]; return `color-mix(in oklab, ${to} ${Math.round(((h - a) / (b - a)) * 100)}%, ${from})`; };
/** Where the sun (or, at night, the moon) stands: percent across, percent up. */
const orbit = (i: number) => { const h = i / 2, up = h >= 6 && h <= 18; return { up, x: ((i + 0.5) / HALVES) * 100, y: Math.sin((((h + 18) % 12) / 12) * Math.PI) * 78 }; };
const arc = Array.from({ length: 25 }, (_, k) => orbit(12 + k)).map((p, k) => (k === 24 ? { ...p, y: 0 } : p));

function story(m: Moment) {
  if (m.main === "backup") return "The battery has run low, so a backup generator is keeping the lights on.";
  if (m.main === "battery") return m.solar > 1 ? "The sun is low, so the battery is doing most of the work." : "The sun is down. The town is running on sunshine saved earlier.";
  if (m.backup > m.load * 0.1) return "The sun is weak, so a backup generator is helping it along.";
  return m.charging ? "The sun is running the town, and filling the battery for tonight." : m.full ? "The sun is running the town, and the battery is full." : "The sun is running the town.";
}

function Choice<T>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T; onPick: (v: T) => void }) {
  return <fieldset><legend>{label}</legend><div className="seg">{options.map(([v, text]) => <button key={text} type="button" aria-pressed={v === value} onClick={() => onPick(v)}>{text}</button>)}</div></fieldset>;
}

export function SiteConsole() {
  const [weather, setWeather] = useState<Weather>("clear");
  const [use, setUse] = useState(1);
  const [at, setAt] = useState(40);
  const [playing, setPlaying] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const [day, sum] = useMemo(() => { const steps = simulate(weather, use); return [moments(steps), totals(steps)] as const; }, [weather, use]);
  const m = day[at], most = Math.max(...day.map((d) => d.load));
  const share = (s: Source) => Math.round((sum[s] / sum.load) * 100);
  const backup = sum.backup > 0.5 ? Math.max(1, share("backup")) : 0, sun = share("solar"), saved = 100 - sun - backup;

  const play = () => { setAt(10); setPlaying(true); };
  const move = (i: number) => { setPlaying(false); setAt(i); };
  // The day plays once by itself, the first time it is properly on screen.
  useEffect(() => {
    if (prefersStill()) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); setAt(10); setPlaying(true); } }, { threshold: 0.6 });
    io.observe(panel.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => { if (at >= 42) setPlaying(false); else setAt(at + 1); }, 190);
    return () => clearTimeout(t);
  }, [playing, at]);

  const pick = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    move(Math.min(HALVES - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * HALVES))));
  };
  const o = orbit(at);
  return (
    <div className="console">
      <div ref={panel} className="day" style={{ "--sky": sky(at / 2) } as React.CSSProperties}>
        <div className="day-now">
          <p className="console-time">{clock(at)}</p>
          <p className="console-story">{story(m)}</p>
          <div className="cell" role="img" aria-label={`Battery ${Math.round(m.soc * 100)}% full`}>
            <span className="cell-body"><i style={{ width: `${m.soc * 100}%` }} /></span>
            <span>Battery {Math.round(m.soc * 100)}% full</span>
          </div>
        </div>
        <div className="day-plot" onPointerDown={pick} onPointerMove={(e) => (e.pointerType === "mouse" && !playing || e.buttons > 0) && pick(e)} role="img" aria-label={`Where the town's power comes from over one day: ${sun}% straight from the sun, ${saved}% from the battery, ${backup}% from backup.`}>
          <div className={`heaven heaven-${weather}`}>
            {arc.map((p) => <i key={p.x} className="arc" style={{ left: `${p.x}%`, bottom: `${p.y}%` }} />)}
            <b key={String(o.up)} className={o.up ? "sun" : "moon"} style={{ left: `${o.x}%`, bottom: `${o.y}%` }} />
          </div>
          <div className="day-dots">
            {day.map((d, i) => (
              <div key={i} className={i === at ? "on" : i < at ? "past" : ""}>
                {order.map((s) => { const n = Math.round((d[s] / most) * TALL); return n > 0 && <i key={s} className={`by-${s}`} style={{ "--n": n } as React.CSSProperties} />; })}
              </div>
            ))}
          </div>
        </div>
        <input type="range" min={0} max={HALVES - 1} value={at} onChange={(e) => move(+e.target.value)} aria-label="Time of day" aria-valuetext={`${clock(at)}. ${story(m)}`} />
        <div className="day-hours" aria-hidden="true">{["Midnight", "6 am", "Noon", "6 pm", "Midnight"].map((t, i) => <span key={i}>{t}</span>)}</div>
        <div className="day-key">
          <dl>
            <div><dt><i className="by-solar" />Straight from the sun</dt><dd>{sun}%</dd></div>
            <div><dt><i className="by-battery" />Saved sun, from the battery</dt><dd>{saved}%</dd></div>
            <div><dt><i className="by-backup" />Backup generator</dt><dd>{backup}%</dd></div>
          </dl>
          <button type="button" className="play" onClick={() => (playing ? setPlaying(false) : play())}>{playing ? "Pause" : "Play the day"}</button>
        </div>
      </div>
      <div className="console-foot">
        <Choice label="What is the weather like?" options={weathers} value={weather} onPick={setWeather} />
        <Choice label="How much power is the town using?" options={uses} value={use} onPick={setUse} />
        <p className="day-note">More dots means the town is using more power. This is a simulated town of 6,000 people, not live data.</p>
      </div>
    </div>
  );
}
