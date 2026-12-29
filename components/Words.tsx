/** Splits a line into words that rise into place one after another. */
export function Words({ children }: { children: string }) {
  return <span className="words" data-in>{children.split(" ").map((w, i) => <span key={i}><span className="word"><span style={{ "--i": i } as React.CSSProperties}>{w}</span></span>{" "}</span>)}</span>;
}
