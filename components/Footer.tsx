"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { closings, contactEmail, nav, solutions } from "@/lib/content";
import { Btn } from "./Btn";
import { Ground } from "./Ground";
import { Halftone } from "./Halftone";
import { Mark } from "./Logo";
import { PauseMotion } from "./PauseMotion";
import { Words } from "./Words";

/** Every page closes on its own line and picture. The giant name is kept for Home. */
export function Footer() {
  const path = usePathname();
  const end = closings.find((c) => path.startsWith(c.path))!;
  return (
    <footer className="footer">
      <Ground key={end.ground} preset={end.ground} field={0} />
      {path !== "/contact" && (
        <div className="closing" key={end.path} data-touch>
          <Halftone name={end.art} fit="cover" cell={5} />
          <div className="wrap">
            <h2 className="serif-display"><Words>{end.line}</Words></h2>
            <Btn href="/contact" tone="chalk">{end.label}</Btn>
          </div>
        </div>
      )}
      <div className="wrap footer-in">
        <div className="footer-links" data-quiet>
          <nav aria-label="Pages">{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
          <nav aria-label="Solutions">{solutions.map((s) => <Link key={s.id} href={`/solutions#${s.id}`}>{s.name}</Link>)}</nav>
          <div><a href={`mailto:${contactEmail}`}>{contactEmail}</a><Link href="/contact">Project enquiry</Link></div>
        </div>
        {path === "/" && <p className="wordmark" aria-hidden="true"><Mark /><span>Vectris</span></p>}
        <div className="mono footer-base" data-quiet><p>© {new Date().getFullYear()} Vectris. Power, from the ground up.</p><PauseMotion /></div>
      </div>
    </footer>
  );
}
