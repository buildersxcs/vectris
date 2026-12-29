import Link from "next/link";
import { contactEmail, nav, solutions } from "@/lib/content";
import { Btn } from "./Btn";
import { Ground } from "./Ground";
import { Mark } from "./Logo";
import { PauseMotion } from "./PauseMotion";

export function Footer() {
  return (
    <footer className="footer">
      <Ground preset="dusk" field={0.5} />
      <div className="wrap footer-in">
        <div className="footer-top">
          <h2 className="serif-title">Tell us about the place, and who lives there.</h2>
          <Btn href="/contact" tone="chalk">Start a project</Btn>
        </div>
        <div className="footer-links" data-quiet>
          <nav aria-label="Pages">{nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}</nav>
          <nav aria-label="Solutions">{solutions.map((s) => <Link key={s.id} href={`/solutions#${s.id}`}>{s.name}</Link>)}</nav>
          <div><a href={`mailto:${contactEmail}`}>{contactEmail}</a><Link href="/contact">Project enquiry</Link></div>
        </div>
        <p className="wordmark" aria-hidden="true"><Mark /><span>Vectris</span></p>
        <div className="mono footer-base" data-quiet><p>© {new Date().getFullYear()} Vectris. Power, from the ground up.</p><PauseMotion /></div>
      </div>
    </footer>
  );
}
