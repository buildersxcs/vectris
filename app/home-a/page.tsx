import type { Metadata } from "next";
import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Compare } from "@/components/Compare";
import { Ground } from "@/components/Ground";
import { Halftone } from "@/components/Halftone";
import { Mark } from "@/components/Logo";
import { Photo } from "@/components/Photo";
import { SiteConsole } from "@/components/SiteConsole";
import { articles, care, facts, hours, materials, projects, solutions } from "@/lib/content";
import s from "./a.module.css";

export const metadata: Metadata = { title: "Home, version A", robots: { index: false } };

const [solar, storage, mini, lines, metering, care24] = solutions;
const PEOPLE = 563, GOAL = 300, ACROSS = 33;

/** A service tile: what it is, one fact, and somewhere to go. The picture or colour behind it is passed in. */
const Service = ({ of, className, fact, children }: { of: (typeof solutions)[number]; className: string; fact: string; children?: React.ReactNode }) => (
  <Link href={`/solutions#${of.id}`} className={`${s.service} ${className}`} data-touch>
    {children}
    <h3>{of.name}</h3>
    <p className="mono">{fact}</p>
  </Link>
);

export default function HomeA() {
  const [lead, ...rest] = projects;
  return (
    <div className={s.a}>
      <section className={s.hero}>
        <div className={s.intro}>
          <h1>Power, from the ground up. <span>Made from the earth, for people across Africa.</span></h1>
          <Btn href="/solutions">See what we build</Btn>
        </div>
        <div className={s.frames}>
          <div className={s.wide}><Photo name="linecrew" alt="Three line workers on a platform beside high-voltage insulators" sizes="(min-width: 860px) 58vw, 100vw" priority /></div>
          <div className={s.copper}><Ground preset="copper" /><Mark /></div>
          <div className={s.small}><Photo name="pylons" alt="Power lines against an orange sunset" sizes="(min-width: 860px) 17vw, 50vw" priority /></div>
          <div className={s.note}><p>We design it, build it, and stay to run it.</p></div>
        </div>
      </section>

      <section className={s.block}>
        <h2 className={s.say}>Everything that makes electricity begins in the ground. <span>We borrow four materials, use as little as we can, and plan how they go back.</span></h2>
        <ul className={s.specimens}>
          {materials.map((m) => <li key={m.name}><Photo name={m.photo} alt={m.alt} sizes="(min-width: 860px) 40vw, 50vw" /><h3>{m.name}</h3><p>{m.role}</p></li>)}
        </ul>
      </section>

      <section className={s.block}>
        <h2 className={s.say}>Six services, one system. <span>Take one part, or the whole chain.</span></h2>
        <div className={s.bento}>
          <Service of={solar} fact={solar.specs[0][1]} className={`${s.b1} ${s.onPhoto}`}><Photo name="panels" alt="" sizes="(min-width: 860px) 58vw, 100vw" /></Service>
          <Service of={storage} fact={storage.specs[0][1]} className={s.b2}><Halftone name="battery" cell={3} /></Service>
          <Service of={mini} fact={mini.specs[1][1]} className={`${s.b3} ${s.onCopper}`}><p className={s.figure}>10,000</p></Service>
          <Service of={care24} fact={care24.specs[0][1]} className={s.b6}><p className={s.figure}>24 h</p></Service>
          <Service of={lines} fact={lines.specs[0][1]} className={`${s.b4} ${s.onPhoto}`}><Photo name="nightline" alt="" sizes="(min-width: 860px) 58vw, 100vw" /></Service>
          <Service of={metering} fact={metering.specs[2][1]} className={`${s.b5} ${s.onPhoto}`}><Photo name="technician" alt="" sizes="(min-width: 860px) 33vw, 100vw" /></Service>
        </div>
      </section>

      <section className={`${s.block} ${s.person}`}>
        <Photo name="portrait" alt="A woman looking up towards the sky" sizes="(min-width: 860px) 42vw, 100vw" />
        <div className={s.panel}>
          <h2 className="serif-title">The brief is always a person.</h2>
          <ol>{hours.map((h) => <li key={h.time}><span className="mono">{h.time}</span><b>{h.who}</b><p>{h.text}</p></li>)}</ol>
        </div>
      </section>

      <section className={`${s.block} ${s.count}`}>
        <div>
          <p className={s.huge}>563<span>million</span></p>
          <p>{facts[0].text} Each dot is a million of them. The copper ones are the {facts[2].value} that Mission 300 aims to connect by 2030.</p>
          <p className="mono"><a className="source" href={facts[0].url}>{facts[0].source}</a><br /><a className="source" href={facts[2].url}>{facts[2].source}</a></p>
        </div>
        <svg viewBox={`0 0 ${ACROSS} ${Math.ceil(PEOPLE / ACROSS)}`} role="img" aria-label="563 dots, 300 of them copper">
          {Array.from({ length: PEOPLE }, (_, i) => <circle key={i} cx={(i % ACROSS) + 0.5} cy={Math.floor(i / ACROSS) + 0.5} r=".27" className={i < GOAL ? s.lit : undefined} />)}
        </svg>
      </section>

      <section className={s.block}>
        <h2 className={s.say}>The sun sets. The power stays. <span>Slide through a day and see what is running the town.</span></h2>
        <div className={`moss ${s.graph}`}><SiteConsole /></div>
      </section>

      <section className={s.block}>
        <div className={s.row}><h2 className={s.say}>Designed for real ground. <span>Four reference designs, with the numbers showing.</span></h2><Btn href="/projects">All projects</Btn></div>
        <div className={s.projects}>
          <Link href={`/projects#${lead.id}`} className={s.lead}>
            <Photo name={lead.photo} alt={lead.alt} sizes="(min-width: 860px) 62vw, 100vw" open="See the design" />
            <h3>{lead.name}</h3>
            <dl>{lead.specs.slice(0, 3).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </Link>
          <div className={s.side}>{rest.map((p) => <Link key={p.id} href={`/projects#${p.id}`}><Photo name={p.photo} alt={p.alt} sizes="(min-width: 860px) 18vw, 45vw" /><span><b>{p.name}</b>{p.setting}</span></Link>)}</div>
        </div>
      </section>

      <section className={`${s.block} ${s.care}`}>
        <Photo name="river" alt="Braided river running through green land, seen from above" sizes="(min-width: 860px) 50vw, 100vw" />
        <div>
          <h2 className="serif-title">Borrowed, not taken.</h2>
          <dl>{care.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.text}</dd></div>)}</dl>
        </div>
      </section>

      <section className={s.block}>
        <div className={s.row}><h2 className={s.say}>Field notes. <span>What we are learning as we go.</span></h2><Btn href="/news">All notes</Btn></div>
        <ul className={s.notes}>{articles.slice(0, 3).map((a) => <li key={a.slug}><Link href={`/news/${a.slug}`}><Photo name={a.photo} alt="" sizes="(min-width: 860px) 32vw, 100vw" open="Read note" /><h3>{a.title}</h3><p>{a.summary}</p></Link></li>)}</ul>
      </section>

      <section className={`${s.block} ${s.end}`}>
        <Ground preset="copper" />
        <h2>Tell us about the place, and who lives there.</h2>
        <Btn href="/contact" tone="chalk">Start a project</Btn>
      </section>
      <Compare at="a" />
    </div>
  );
}
