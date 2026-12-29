import { Words } from "./Words";

/** `over` sets the title on top of full-bleed media. `split` puts media beside a colour panel, on the right when `flip` is set. */
export function PageHero({ title, text, layout, tone = "", flip = false, children }: { title: string[]; text: string; layout: "over" | "split"; tone?: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <section className={`page-hero hero-${layout} ${flip ? "flip" : ""} ${tone && `tone-${tone}`}`}>
      <div className="hero-media">{children}</div>
      <div className="hero-copy">
        <h1 className={layout === "over" ? "display" : "serif-display"}>{title.map((l) => <span key={l} className="line"><Words>{l}</Words></span>)}</h1>
        <p className="lede" data-quiet>{text}</p>
      </div>
    </section>
  );
}
