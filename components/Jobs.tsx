/** What the software does, each shown as a small working picture. They run by themselves and stop with "Pause motion". */
const dot = (x: number, y: number, r: number) => `M${(x - r).toFixed(1)} ${y.toFixed(1)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const grid = (cols: number, rows: number, keep: (x: number, y: number) => boolean, at: (x: number, y: number) => string) => Array.from({ length: cols * rows }, (_, i) => [i % cols, Math.floor(i / cols)]).filter(([x, y]) => keep(x, y)).map(([x, y]) => at(x, y)).join("");

// Two days of sun, 48 columns wide.
const sun = (x: number) => Math.max(0, Math.sin(((x % 24) - 5) / 14 * Math.PI)) * ((x % 24) > 5 && (x % 24) < 19 ? 1 : 0) * (x < 24 ? 11 : 8);
const days = (r: number) => grid(48, 12, (x, y) => 12 - y <= sun(x), (x, y) => dot(16 + x * 12, 24 + y * 15, r));
const Forecast = () => (
  <svg viewBox="0 0 596 240" aria-hidden="true">
    <path d={grid(48, 12, () => true, (x, y) => dot(16 + x * 12, 24 + y * 15, 1))} opacity=".3" />
    <path d={days(3.6)} fill="none" stroke="currentColor" strokeWidth="1" />
    <clipPath id="known"><rect className="known" width="596" height="240" /></clipPath>
    <path d={days(4.6)} clipPath="url(#known)" />
    <g className="now"><path d="M0 8V204" stroke="currentColor" strokeWidth="1.5" /></g>
    <g className="job-label"><text x="12" y="232">Today</text><text x="300" y="232">Tomorrow</text></g>
  </svg>
);
const Share = () => (
  <svg viewBox="0 0 400 240" aria-hidden="true">
    {["Sun", "Battery", "Grid", "Generator"].map((t, i) => (
      <g key={t} className="feed" style={{ "--i": i } as React.CSSProperties}>
        <path className="lane" d={`M96 ${36 + i * 56}C200 ${36 + i * 56} 200 120 312 120`} /><text x="0" y={41 + i * 56}>{t}</text>
      </g>
    ))}
    <path d={grid(7, 7, (x, y) => Math.hypot(x - 3, y - 3) < 3.6, (x, y) => dot(328 + x * 10, 90 + y * 10, 4))} />
    <text x="358" y="182" textAnchor="middle">Town</text>
  </svg>
);
const bad = (x: number, y: number) => x > 4 && x < 7 && y > 0 && y < 3;
const wire = (inside: boolean) => grid(9, 5, () => true, (x, y) => [[1, 0], [0, 1]].filter(([a, b]) => x + a < 9 && y + b < 5 && (bad(x, y) || bad(x + a, y + b)) === inside).map(([a, b]) => `M${24 + x * 44} ${26 + y * 46}l${a * 44} ${b * 46}`).join(""));
const Protect = () => (
  <svg viewBox="0 0 400 240" aria-hidden="true">
    <path className="wires" d={wire(false)} /><path className="wires cut" d={wire(true)} />
    <path d={grid(9, 5, (x, y) => !bad(x, y), (x, y) => dot(24 + x * 44, 26 + y * 46, 7))} />
    <path className="fault" d={grid(9, 5, bad, (x, y) => dot(24 + x * 44, 26 + y * 46, 7))} />
  </svg>
);
const log = [["17:40", "Sun fading. Battery takes over."], ["19:10", "Evening peak. Cold rooms wait an hour."], ["02:00", "Town asleep. Keeping a third in reserve."]];
const Explain = () => <div><p className="mono log-name">Example log</p><ol className="log">{log.map(([t, x], i) => <li key={t} style={{ "--i": i } as React.CSSProperties}><span className="mono">{t}</span><span>{x}</span></li>)}</ol></div>;

const jobs = [
  ["Forecast", "Predicts sun and demand two days ahead, and corrects itself every half hour.", "rain", Forecast],
  ["Share", "Picks the cheapest mix that still keeps your reserve.", "sand", Share],
  ["Protect", "Cuts off the smallest area around a fault. Everyone else stays on.", "moss", Protect],
  ["Explain", "Writes down why, so an engineer can check it in the morning.", "lichen", Explain],
] as const;
export const Jobs = () => <div className="jobs">{jobs.map(([name, text, tone, Picture]) => <article key={name} className={tone === "moss" ? "moss" : `tone-${tone}`} data-in><Picture /><div><h3>{name}</h3><p>{text}</p></div></article>)}</div>;
