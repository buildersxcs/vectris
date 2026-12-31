import { Words } from "./Words";

/** Every section opens the same way: a large heading on the left; its line of text and button together on the right, level with the last line. */
/** `wide` lets one heading on a page run the full width, with its text and button in a row beneath. */
export function Head({ title, text, wide, children }: { title: string; text?: string; wide?: boolean; children?: React.ReactNode }) {
  return <div className={`head ${wide ? "wide" : ""}`}><h2 className="title"><Words>{title}</Words></h2>{text && <div className="head-side"><p className="lede">{text}</p>{children}</div>}</div>;
}
