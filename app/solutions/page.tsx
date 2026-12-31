import type { Metadata } from "next";
import { Btn } from "@/components/Btn";
import { Say, Top } from "@/components/Frame";
import { Halftone } from "@/components/Halftone";
import { Photo } from "@/components/Photo";
import { Growth } from "@/components/Growth";
import { Sectors } from "@/components/Sectors";
import { solutions } from "@/lib/content";

export const metadata: Metadata = { title: "Solutions", description: "Solar, storage, mini-grids, lines and substations, metering and operations, delivered as one system." };
const faqs = [
  ["Do we have to buy the system?", "No. You can buy it outright, or sign a long-term agreement and pay for the power it delivers. We set out both, side by side."],
  ["Can you work with equipment we already own?", "Yes. We test what you have, keep what is sound and design around it. Keeping good equipment working is part of the job."],
  ["What happens if the main grid arrives?", "Our mini-grids are built to common distribution standards, so they can connect to the main grid and keep supplying when it drops."],
  ["What happens at the end of its life?", "The design includes a return plan: what can be reused, what can be recycled, who collects it and how that is paid for."],
];
export default function Solutions() {
  return (
    <>
      <Top shape="wide" title="From earth to everyday." text="Take one part, or the whole chain." action={<Btn href="/contact">Start a project</Btn>}>
        <Photo name="panels" alt="Rows of solar panels catching warm light" sizes="(min-width: 860px) 74vw, 100vw" priority />
        <div className="dots-panel"><Halftone name="battery" cell={2.4} /></div>
        <p className="note note-hot">Each piece works with the next, and with what you already have.</p>
      </Top>
      <section className="block">
        <Say title="Six services." text="Pick what you need. We make it work as one system." />
        <div className="services">{solutions.map((s) => (
          <article key={s.id} id={s.id} className="panel service-panel" data-touch>
            <div className="service-words"><h3>{s.name}</h3><p className="lede">{s.line}</p><dl className="figures">{s.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
            <Halftone name={s.art} alt={s.artAlt} cell={3.4} />
          </article>
        ))}</div>
      </section>
      <section className="block"><Say title="Who we work with." text="Pick one to see what they ask us for." /><Sectors /></section>
      <Growth />
      <section className="block questions"><Say title="Good questions." text="Straight answers." /><div className="faq">{faqs.map(([q, a], i) => <details key={q} name="faq" open={!i}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    </>
  );
}
