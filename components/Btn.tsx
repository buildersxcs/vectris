import Link from "next/link";

/** An arrow in a tile, with a second one waiting to take its place on hover. */
export const Arrow = () => <span className="btn-arrow" aria-hidden="true">{[0, 1].map((i) => <svg key={i} viewBox="0 0 16 16"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" /></svg>)}</span>;

/** The label rolls, the arrow travels and one colour sweeps across both, so the whole button answers together. */
export const BtnFace = ({ children }: { children: string }) => (
  <>
    <span className="btn-label"><span className="btn-roll"><span>{children}</span><span aria-hidden="true">{children}</span></span></span>
    <Arrow />
  </>
);
export function Btn({ href, tone = "ink", children }: { href: string; tone?: "ink" | "chalk" | "fern"; children: string }) {
  return <Link href={href} className={`btn btn-${tone}`}><BtnFace>{children}</BtnFace></Link>;
}
