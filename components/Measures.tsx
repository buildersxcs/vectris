/** Four things to count, each drawn with the dots that will be counted. */
const measures = [
  ["Hours of supply", "Read at the customer’s meter, every day.", "rain"],
  ["Diesel avoided", "Litres not burned, against each site’s own baseline.", "blush"],
  ["Local work", "Hours worked and skills certified, town by town.", "sand"],
  ["Material returned", "Weight reused, against the weight we brought in.", "sage"],
];
type Dot = [x: number, y: number, r: number, on?: boolean];
const ring = (n: number, r: number, size: number): Dot[] => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - Math.PI / 2; return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r, size]; });
const person = (x: number): Dot[] => [[x, 40, 13], ...[-1, 0, 1].flatMap((c) => [72, 86, 100, 114].map((y, r): Dot => [x + c * (r ? 11 : 14), y, 5.5])), ...[128, 142, 156].flatMap((y) => [-1, 1].map((c): Dot => [x + c * 8, y, 5.5]))];
const pictures: Dot[][] = [
  // A day: 24 hours in a circle.
  [...ring(24, 78, 7), [100, 100, 6], [100, 82, 4], [100, 66, 4], [100, 50, 4], [116, 109, 4], [131, 118, 4]],
  // A drum, most of it never used.
  Array.from({ length: 63 }, (_, i): Dot => { const x = i % 7, y = Math.floor(i / 7); return [46 + x * 18, 28 + y * 18, 6, y > 6]; }),
  [...person(46), ...person(100), ...person(154)],
  // Out and back again.
  [...ring(32, 74, 6).slice(5), [100, 26, 6], [122, 26, 6], [111, 15, 6], [111, 37, 6], [100, 4, 6], [100, 48, 6]],
];
export const Measures = () => (
  <div className="measures">
    {measures.map(([name, text, tone], n) => (
      <article key={name} className={`tone-${tone}`} data-in>
        <svg viewBox="0 0 200 200" aria-hidden="true">{pictures[n].map(([x, y, r, on = true], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} className={on ? "" : "empty"} style={{ "--i": i / pictures[n].length } as React.CSSProperties} />)}</svg>
        <div><h3>{name}</h3><p>{text}</p></div>
      </article>
    ))}
  </div>
);
