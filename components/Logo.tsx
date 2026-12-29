export const bars = ["M0 0l4 3.6v10l-4-3.6z", "M5.5 5l4 3.6v10l-4-3.6z", "M11 10l2 1.8 2-1.8v10.4L13 22.2l-2-1.8z", "M16.5 8.6l4-3.6v10l-4 3.6z", "M22 3.6l4-3.6v10l-4 3.6z"];

/** Five conductors cut to a V. They lengthen like a load rising when the logo is hovered. */
export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 26 24" aria-hidden="true">
      {bars.map((d, i) => (
        <path key={d} d={d} style={{ "--i": Math.abs(i - 2) } as React.CSSProperties} />
      ))}
    </svg>
  );
}
export const Logo = () => <span className="logo" translate="no"><Mark />Vectris</span>;
