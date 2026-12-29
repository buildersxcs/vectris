import Link from "next/link";
import { Halftone } from "./Halftone";

const tags = [
  { label: "Solar field", href: "/solutions#solar", wide: [13, 47.2], tall: [24, 41.5] },
  { label: "Lines", href: "/solutions#lines", wide: [86, 20.6], tall: [76, 20.8] },
  { label: "Battery storage", href: "/solutions#storage", wide: [52.5, 47.2], tall: [44, 54.8] },
  { label: "Homes", href: "/solutions#mini-grids", wide: [91, 43.4], tall: [75, 51.6] },
];

/** The hero: a whole power network in one dot picture, with its parts labelled. Phones get their own framing. */
export function Scene() {
  return (["wide", "tall"] as const).map((size) => (
    <div key={size} className={`scene scene-${size}`}>
      <Halftone name={size === "wide" ? "land" : "landm"} cell={4} fit="cover" alt="A power network: solar panels, a battery, transmission towers and homes" />
      <div className="tags">{tags.map((t) => <Link key={t.label} href={t.href} style={{ left: `${t[size][0]}%`, top: `${t[size][1]}%` }}><span>{t.label}</span></Link>)}</div>
    </div>
  ));
}
