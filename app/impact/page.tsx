import type { Metadata } from "next";
import { Ground } from "@/components/Ground";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Halftone } from "@/components/Halftone";
import { Head } from "@/components/Head";
import { Measures } from "@/components/Measures";
import { Words } from "@/components/Words";
import { facts } from "@/lib/content";
export const metadata: Metadata = { title: "Impact", description: "How Vectris treats people, land and materials, what it measures and what it plans to give back." };
const ledger = [
  ["Silicon and glass", "Sand becomes a panel. At the end, the glass and frames come out first.", "sand", "Rippled sand", "panel", "a solar panel"],
  ["Copper", "Ore becomes cable. We log every length going in, and collect it coming out.", "copper", "Copper strip", "drum", "a drum of cable"],
  ["Iron phosphate", "Rock becomes a battery. Tired cells get a gentler second job first.", "iron", "Rusted iron", "battery", "a battery container"],
  ["Steel and concrete", "Iron and stone become towers, bolted so they can move to another site.", "stone", "Stony red ground", "pylon", "a transmission tower"],
];
const promises = [
  ["Ask first", "Open meetings come before a layout is drawn. We publish what changed because of them.", "meeting", "Women in bright cloth at an outdoor meeting", "lichen"],
  ["Leave room", "We avoid homes, farms and wetlands. Where land is needed, terms are written, fair and translated.", "farmland", "Green plots of farmland under a wide sky", "sand"],
  ["Keep people safe", "Anyone can stop work. Incidents are reported, investigated and shared.", "roofers", "Two workers in hard hats on a roof", "rain"],
  ["Teach the work", "Local technicians are trained on the system they will look after.", "technician", "An electrician in a yellow hard hat wiring a meter", "blush"],
];
export default function Impact() {
  return (
    <>
      <PageHero layout="split" flip tone="lichen" title={["The land gives.", "We answer for it."]} text="Clean power still starts with digging. We would rather say so, use less, and plan the return.">
        <Photo name="soil" alt="Two hands holding dark soil" sizes="(min-width: 900px) 50vw, 100vw" priority />
      </PageHero>
      <section className="block wrap facts">{facts.map((f) => <div key={f.value} data-in><p className="giant">{f.value}</p><div><p className="lede">{f.text}</p><a className="source" href={f.url}>{f.source}</a></div></div>)}</section>
      <section className="tone-sand block"><div className="wrap">
        <Head title="Where it comes from, where it goes" text="Every site plan starts with a material ledger. These are its main lines." />
        <div className="ledger">{ledger.map(([name, text, raw, rawAlt, made, madeAlt]) => (
          <article key={name} data-touch>
            <div className="loop">
              <Halftone name={raw} alt={rawAlt} fit="cover" cell={2.4} className="raw" /><Halftone name={made} alt={madeAlt} cell={2} className="made" />
              <svg viewBox="0 0 500 250" aria-hidden="true"><path d="M186 92H288" /><path className="tip" d="M280 80l12 12-12 12" /><path d="M404 216C340 256 172 256 100 204" /><path className="tip" d="M99 221l-5-22 22 3" /></svg>
            </div>
            <h3>{name}</h3><p>{text}</p>
          </article>))}
        </div>
      </div></section>
      <section className="photo-band"><Photo name="mangrove" alt="Green river channels winding through sand and mangroves" sizes="100vw" className="drift" /><div className="wrap"><h2 className="display"><Words>The best site plan leaves the river alone.</Words></h2></div></section>
      <section className="block wrap"><Head title="What we will count" text="Results will appear here, site by site, as systems come into service." /><Measures /></section>
      <section className="promise-band block"><Ground preset="leaf" /><div className="wrap">
        <h2 className="serif-display"><Words>Good neighbours first.</Words></h2>
        <ul className="posters" tabIndex={0} aria-label="Our promises to neighbours">{promises.map(([t, x, photo, alt, tone]) => <li key={t} className={`tone-${tone}`}><Photo name={photo} alt={alt} sizes="(min-width: 1100px) 24vw, 78vw" /><div><h3 className="serif-title">{t}</h3><p>{x}</p></div></li>)}</ul>
      </div></section>
    </>
  );
}
