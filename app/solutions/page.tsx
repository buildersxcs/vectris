import type { Metadata } from "next";
import { Fragment } from "react";
import { Btn } from "@/components/Btn";
import { Halftone } from "@/components/Halftone";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Growth } from "@/components/Growth";
import { Head } from "@/components/Head";
import { Sectors } from "@/components/Sectors";
import { Words } from "@/components/Words";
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
      <PageHero layout="over" title={["From earth", "to everyday"]} text="Take one part or the whole chain. Each piece is designed to work with the next, and with what you already have.">
        <Photo name="panels" alt="Rows of solar panels catching warm light" sizes="100vw" priority />
      </PageHero>
      {/* Each poster slides over the last. The link target sits outside it, because a stuck section has no fixed place to scroll to. */}
      <div className="posters-stack">{solutions.map((s) => (
        <Fragment key={s.id}>
          <span id={s.id} />
          <section className={`solution tone-${s.tone}`} aria-label={s.name}>
            <div className="solution-top"><h2 className="display"><Words>{s.name}</Words></h2><p className="lede">{s.line}</p></div>
            <Halftone name={s.art} alt={s.artAlt} className={`solution-art ${s.art === "meter" ? "upright" : ""}`} />
            <div className="solution-foot"><dl className="figures">{s.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl><Btn href="/contact">Start a project</Btn></div>
          </section>
        </Fragment>
      ))}</div>
      <section className="block wrap"><Head title="Who we work with" text="Pick one to see what they ask us for." /><Sectors /></section>
      <Growth />
      <section className="block wrap questions"><h2 className="title"><Words>Good questions</Words></h2><div className="faq">{faqs.map(([q, a], i) => <details key={q} name="faq" open={!i}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    </>
  );
}
