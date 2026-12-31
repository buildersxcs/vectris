import Link from "next/link";
import s from "./Compare.module.css";

/** Temporary: jumps between the two Home directions and the current page. Delete it once one is chosen. */
export function Compare({ at }: { at: "a" | "b" }) {
  return (
    <nav aria-label="Compare Home versions" className={s.bar}>
      <Link href="/home-a" aria-current={at === "a" ? "page" : undefined}>A<span> Framed</span></Link>
      <Link href="/home-b" aria-current={at === "b" ? "page" : undefined}>B<span> Cinematic</span></Link>
      <Link href="/">Current</Link>
    </nav>
  );
}
