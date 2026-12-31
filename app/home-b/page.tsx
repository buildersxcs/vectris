import type { Metadata } from "next";
import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Compare } from "@/components/Compare";
import { Ground } from "@/components/Ground";
import { Lights } from "@/components/Lights";
import { Photo } from "@/components/Photo";
import { SiteConsole } from "@/components/SiteConsole";
import { care, hours, materials, projects } from "@/lib/content";
import { Film, Reel } from "./Reel";
import s from "./b.module.css";

export const metadata: Metadata = { title: "Home, version B", robots: { index: false } };

export default function HomeB() {
  return (
    <div className={s.b}>
      <Film />

      <section className={s.words}>
        <Ground preset="sand" />
        <p>Everything that makes electricity begins in the ground. We borrow it with care, and return it to people as light, cold, heat and work.</p>
      </section>

      <section aria-label="Materials">
        <ul className={s.earth}>{materials.map((m) => <li key={m.name}><Photo name={m.photo} alt={m.alt} sizes="(min-width: 860px) 25vw, 50vw" className="drift" /><h2>{m.name}</h2><p>{m.role}</p></li>)}</ul>
      </section>

      <Reel />

      <section className={s.portrait}>
        <Photo name="portrait" alt="A woman looking up towards the sky" sizes="100vw" />
        <h2 className="serif-display">The brief is always a person.</h2>
        <ol>{hours.map((h) => <li key={h.time}><span className="mono">{h.time}</span><b>{h.who}</b><p>{h.text}</p></li>)}</ol>
      </section>

      <Lights />

      <section className={`moss ${s.day}`}>
        <h2>The sun sets. The power stays.</h2>
        <SiteConsole />
      </section>

      <section className={s.places}>
        <div className={s.head}><h2>Designed for real ground</h2><Btn href="/projects">All projects</Btn></div>
        <ul>{projects.map((p) => <li key={p.id}><Link href={`/projects#${p.id}`}><Photo name={p.photo} alt={p.alt} sizes="(min-width: 860px) 66vw, 100vw" className="drift" open="See the design" /><h3>{p.name}</h3><p>{p.specs[0][1]} {p.specs[0][0].toLowerCase()}. {p.setting}.</p></Link></li>)}</ul>
      </section>

      <section className={s.river}>
        <Photo name="river" alt="Braided river running through green land, seen from above" sizes="100vw" className="drift" />
        <h2 className="serif-display">Borrowed, not taken.</h2>
        <ul>{care.map((c) => <li key={c.name}><b>{c.name}</b><p>{c.text}</p></li>)}</ul>
      </section>

      <section className={s.end}>
        <Photo name="masts" alt="Radio masts against a fading sunset" sizes="100vw" />
        <h2 className="serif-display">Tell us about the place, and who lives there.</h2>
        <Btn href="/contact" tone="chalk">Start a project</Btn>
      </section>
      <Compare at="b" />
    </div>
  );
}
