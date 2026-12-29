/** Five dotted lines rising from one root: a seedling, a sunrise and a V. Each dot is [x, y, radius] in a 100 box. */
export const dots = [-2, -1, 0, 1, 2].map((line) => [0, 1, 2, 3, 4].slice(Math.abs(line % 2)).map((k) => {
  const turn = line * 0.325, reach = 16.5 + k * 13.9;
  return [50 + Math.sin(turn) * reach, 87 - Math.cos(turn) * reach, 3.2 + k * 0.8].map((n) => +n.toFixed(2));
}));
export const root = [50, 87, 5.6];

/** The lines reach a little further when the logo is hovered, the middle one first. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx={root[0]} cy={root[1]} r={root[2]} />
      {dots.map((line, i) => <g key={i} style={{ "--i": Math.abs(i - 2) } as React.CSSProperties}>{line.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} />)}</g>)}
    </svg>
  );
}
export const Logo = () => <span className="logo" translate="no"><Mark />Vectris</span>;
