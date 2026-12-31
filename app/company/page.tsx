import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { Halftone } from "@/components/Halftone";
import { MarkWindow } from "@/components/MarkWindow";
import { Ground } from "@/components/Ground";
import { Photo } from "@/components/Photo";
import { Say, Top } from "@/components/Frame";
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
      <Top shape="wide" title="Close to the ground. Close to people." text="One mission: dependable power for Africa.">
        <Photo name="engineer" alt="Engineer in an orange hard hat in front of two trucks" sizes="(min-width: 860px) 74vw, 100vw" priority />
        <Photo name="lagos" alt="A busy city seen from above" sizes="(min-width: 860px) 24vw, 50vw" priority />
        <p className="note note-hot">Made with respect for the earth it comes from.</p>
      </Top>
      <section className="block vector"><MarkWindow photo="pylons" alt="Power lines against an orange sunset, seen through the Vectris mark" /><p className="serif-title">A vector has size and direction. So does good infrastructure: big enough for the load, and pointed at the people who need it.</p></section>
      <section className="block">
        <Say title="What we hold to." text="Four things we check every decision against." />
        <div className="beliefs"><Photo name="potter" alt="A potter in an orange cap working at the wheel by a window" sizes="(min-width: 860px) 40vw, 100vw" /><ul>{beliefs.map(([t, x]) => <li key={t} className="panel"><h3 className="serif-title">{t}</h3><p>{x}</p></li>)}</ul></div>
      </section>
      <section className="block">
        <Say title="Six teams, one site plan." text="From the first tower to the last meter." />
        <div className="panel"><div className="plan"><Halftone name="plan" cell={2.2} alt="A site plan: towers, a transformer, solar panels, a battery, a service truck and homes joined by power lines" />
          <ol>{teams.map(([name, text, x, y]) => <li key={name} style={{ "--x": `${x}%`, "--y": y } as React.CSSProperties}><b>{name}</b><span>{text}</span></li>)}</ol>
        </div></div>
      </section>
      <section className="block join">
        <div id="careers" className="panel" data-touch><Halftone name="truck" alt="A service truck carrying a ladder and tools" /><h2 className="serif-title">Work with us</h2><p>We have no open roles listed today. If you design, build, code or organise power systems, write to us anyway and tell us what you have kept running.</p><Btn href="/contact">Introduce yourself</Btn></div>
        <div id="investors" className="panel on-dark"><Ground preset="copper" /><h2 className="serif-title">Invest with us</h2><p>We talk to development finance, infrastructure funds and strategic partners about pipeline and platform funding.</p><Btn href="/contact" tone="chalk">Start a conversation</Btn></div>
      </section>
    </>
  );
}
