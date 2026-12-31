"use client";
import { Btn } from "@/components/Btn";
import { Ground } from "@/components/Ground";
import { Halftone } from "@/components/Halftone";
import { Photo } from "@/components/Photo";
import { useSteps } from "@/components/useSteps";
import { Words } from "@/components/Words";
import { solutions } from "@/lib/content";
import s from "./b.module.css";

const film = [
  { photo: "soil", alt: "Two hands holding dark soil", line: "Power, from the ground up" },
  { photo: "pylons", alt: "Power lines against an orange sunset", line: "It crosses the country" },
  { photo: "nairobi", alt: "A city lit at night", line: "And the lights stay on" },
];

/** The whole idea in three shots: earth, power, light. Scrolling moves from one to the next. */
export function Film() {
  const { at, section, go } = useSteps(film.length);
  return (
    <section ref={section} className={s.film} aria-label="From the ground to the light">
      <div className={s.pin}>
        {film.map((f, i) => <div key={f.photo} className={`${s.shot} ${i <= at ? s.on : ""}`}><Photo name={f.photo} alt={f.alt} sizes="100vw" priority={i === 0} /></div>)}
        <div className={s.titles}>
          {film.map((f, i) => { const T = i ? "p" : "h1"; return <T key={f.line} className={`${s.title} ${i === at ? s.now : ""}`}>{i ? f.line : <Words>{f.line}</Words>}</T>; })}
        </div>
        <div className={s.foot}>
          <p>We turn the earth’s own materials into steady power for people across Africa.</p>
          <div className={s.ticks}>{film.map((f, i) => <button key={f.photo} aria-label={`Shot ${i + 1}: ${f.line}`} aria-current={i === at || undefined} onClick={() => go(i)} />)}</div>
          <Btn href="/contact" tone="chalk">Start a project</Btn>
        </div>
      </div>
    </section>
  );
}

/** One picture for each service. Storage has no photo of its own, so it is the page's one dotted drawing. */
const shots = ["panels", null, "farmland", "linecrew", "technician", "roofers"];
export function Reel() {
  const { at, section, go } = useSteps(solutions.length);
  const now = solutions[at];
  return (
    <section ref={section} className={s.reel} aria-label="Services" data-touch>
      <div className={s.pin}>
        {shots.map((name, i) => (
          <div key={i} className={`${s.shot} ${i <= at ? s.on : ""}`}>
            {name ? <Photo name={name} alt="" sizes="100vw" /> : <><Ground preset="copper" /><Halftone name="battery" cell={4.6} /></>}
          </div>
        ))}
        <ol className={s.list}>{solutions.map((x, i) => <li key={x.id}><button aria-current={i === at || undefined} onClick={() => go(i)}>{x.name}</button></li>)}</ol>
        <div key={now.id} className={s.caption}>
          <h2>{now.name}</h2>
          <div><p>{now.line}</p><p className="mono">{now.specs[0][1]}</p><Btn href={`/solutions#${now.id}`} tone="chalk">See how it works</Btn></div>
        </div>
      </div>
    </section>
  );
}
