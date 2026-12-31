import { Words } from "./Words";

/** Every section opens the same way: a large heading on the left; its line of text and button together on the right, level with the last line. */
export function Head({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) {
  return <div className="head"><h2 className="title"><Words>{title}</Words></h2>{text && <div className="head-side"><p className="lede">{text}</p>{children}</div>}</div>;
}
