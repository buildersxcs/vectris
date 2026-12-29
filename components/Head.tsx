import { Words } from "./Words";

/** Every section opens the same way: the heading, then one line of text with its button opposite. */
export function Head({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return <div className="head"><h2 className="title"><Words>{title}</Words></h2>{text && <p className="lede">{text}</p>}{children}</div>;
}
