import { Words } from "./Words";

/** Every heading is one sentence in two tones: the point in dark, the rest in grey. A button may sit at its end. */
export function Say({ title, text, level: H = "h2", children }: { title: string; text?: string; level?: "h1" | "h2"; children?: React.ReactNode }) {
  return <div className="say-row"><H className="say"><Words>{title}</Words>{text && <span className="quiet">{text}</span>}</H>{children}</div>;
}

/** How a page opens: its sentence, then a row of panels composed to fit the first screen. */
export function Top({ title, text, action, shape, children }: { title: string; text: string; action?: React.ReactNode; shape: "four" | "wide" | "flip" | "half" | "solo"; children: React.ReactNode }) {
  return <section className="top"><Say level="h1" title={title} text={text}>{action}</Say><div className={`frames frames-${shape}`}>{children}</div></section>;
}
