"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { nav } from "@/lib/content";
import { Btn } from "./Btn";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const bar = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => { menu.current?.close(); }, [path]);
  useEffect(() => {
    const el = bar.current!;
    let last = scrollY;
    el.classList.remove("away");
    const read = () => {
      const y = scrollY;
      // A few pixels of slack, so a resting thumb does not make the bar flicker.
      if (Math.abs(y - last) < 6) return;
      el.classList.toggle("away", y > last && y > 160); last = y;
    };
    addEventListener("scroll", read, { passive: true });
    return () => removeEventListener("scroll", read);
  }, [path]);
  const links = nav.map((n) => <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>);
  return (
    <header ref={bar} className="header wrap">
      <Link href="/" className="chip" aria-label="Vectris home"><Logo /></Link>
      <nav className="chip nav" aria-label="Main">{links}</nav>
      <div className="header-cta"><Btn href="/contact" tone="fern">Start a project</Btn></div>
      <button className="chip menu-open" onClick={() => menu.current?.showModal()}>Menu</button>
      <dialog ref={menu} className="menu" aria-label="Menu">
        <div className="menu-top"><Logo /><button className="chip" onClick={() => menu.current?.close()}>Close</button></div>
        <nav aria-label="Mobile" onClick={() => menu.current?.close()}>{[...nav, { href: "/contact", label: "Contact" }].map((n, i) => <Link key={n.href} href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined} style={{ "--i": i } as React.CSSProperties}><span>{n.label}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M8.5 3.5 13 8l-4.5 4.5" /></svg></Link>)}</nav>
      </dialog>
    </header>
  );
}
