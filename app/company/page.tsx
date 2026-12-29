import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { Halftone } from "@/components/Halftone";
import { MarkWindow } from "@/components/MarkWindow";
import { Ground } from "@/components/Ground";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Head } from "@/components/Head";
import { Words } from "@/components/Words";
export const metadata: Metadata = { title: "Company", description: "Why Vectris exists, what it holds to, and how to join or invest." };
const beliefs = [
  ["People before megawatts", "We start with who needs power and when. The engineering follows."],
  ["Nature is not a backdrop", "Land, water and shade are part of the design, drawn on the first plan."],
  ["Leave it repairable", "If a part cannot be replaced nearby, it needs a very good reason to be there."],
  ["Stay after the ribbon", "We want to run what we build, so we build it to be run."],
];
/** Where each team's work sits on the drawing, in percent. */
const teams = [
  ["Engineering", "Power systems, civil and protection", 24.5, 18], ["Finance", "Structuring, tariffs and reporting", 69, 38], ["Software", "Control, forecasting and data", 47, 48],
  ["Materials", "Sourcing, reuse and return", 9, 57], ["Field", "Construction, commissioning and care", 55.5, 69], ["Community", "Consent, connections and support", 80, 74],
] as const;
export default function Company() {
  return (
    <>
      <PageHero layout="split" tone="blush" title={["Close to the ground.", "Close to people."]} text="Vectris is a technology and infrastructure company with one mission: dependable power for Africa, made with respect for the earth it comes from.">
        <Photo name="engineer" alt="Engineer in an orange hard hat in front of two trucks" sizes="(min-width: 900px) 50vw, 100vw" priority />
      </PageHero>
      <section className="wrap vector"><MarkWindow photo="pylons" alt="Power lines against an orange sunset, seen through the Vectris mark" /><p className="serif-title">A vector has size and direction. So does good infrastructure: big enough for the load, and pointed at the people who need it.</p></section>
      <section className="beliefs"><Photo name="potter" alt="A potter in an orange cap working at the wheel by a window" sizes="(min-width: 900px) 50vw, 100vw" className="drift" /><div><h2 className="title"><Words>What we hold to</Words></h2><div className="belief-list">{beliefs.map(([t, x]) => <div key={t}><h3>{t}</h3><p>{x}</p></div>)}</div></div></section>
      <section className="tone-sage block"><div className="wrap">
        <Head title="Six teams, one site plan" text="Everyone works from the same drawing, from the first tower to the last meter." />
        <div className="plan"><Halftone name="plan" cell={2.2} alt="A site plan: towers, a transformer, solar panels, a battery, a service truck and homes joined by power lines" />
          <ol>{teams.map(([name, text, x, y]) => <li key={name} style={{ "--x": `${x}%`, "--y": y } as React.CSSProperties}><b>{name}</b><span>{text}</span></li>)}</ol>
        </div>
      </div></section>
      <section className="join">
        <div id="careers" className="tone-lichen" data-touch><Halftone name="truck" alt="A service truck carrying a ladder and tools" /><h2 className="serif-title">Work with us</h2><p>We have no open roles listed today. If you design, build, code or organise power systems, write to us anyway and tell us what you have kept running.</p><Btn href="/contact">Introduce yourself</Btn></div>
        <div id="investors" className="join-ground"><Ground preset="copper" /><h2 className="serif-title">Invest with us</h2><p>We talk to development finance, infrastructure funds and strategic partners about pipeline and platform funding.</p><Btn href="/contact" tone="chalk">Start a conversation</Btn></div>
      </section>
    </>
  );
}
