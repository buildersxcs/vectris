import type { Metadata } from "next";
import { Halftone } from "@/components/Halftone";
import { Ground } from "@/components/Ground";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Head } from "@/components/Head";
import { Jobs } from "@/components/Jobs";
import { SiteConsole } from "@/components/SiteConsole";
import { Words } from "@/components/Words";

export const metadata: Metadata = { title: "Technology", description: "How Vectris software forecasts, shares and protects power, with a working site model to try." };
const layers = [
  ["Ground", "Meters, inverters, batteries and breakers, each reporting its own state.", "sand", "meter", "A prepaid meter"],
  ["Site", "A computer on site makes every urgent decision locally. If the signal drops, the power does not.", "copper", "battery", "A battery container"],
  ["Network", "All sites come together for forecasting, billing, alarms and updates.", "sage", "lines", "A transmission tower and transformer"],
  ["People", "Operators, technicians and customers each see the few things they need to act on.", "lichen", "village", "A small town with power lines"],
];
const specs = [["Local control", "Works without internet"], ["Open protocols", "Modbus, DNP3, IEC\u00a061850"], ["Data", "Yours, exportable at any time"], ["Access", "By role, with two-step sign-in"], ["Updates", "Signed, staged and reversible"], ["Connectivity", "Cellular, radio, satellite"]];
export default function Technology() {
  return (
    <>
      <PageHero layout="over" title={["Every watt", "has a direction"]} text="Our software plans half an hour ahead and shows its reasoning, so less is wasted and more reaches people.">
        <Ground preset="iron" /><Halftone name="tower" fit="cover" className="tower-wide" alt="Looking up at a transmission tower and its lines" /><Halftone name="towerm" fit="cover" className="tower-tall" alt="Looking up at a transmission tower and its lines" />
      </PageHero>
      <section className="moss block"><div className="wrap"><Head title="Run a site for a day" text="Pick an hour to see what is keeping the lights on. Then change the weather and watch how the town copes." /><SiteConsole /></div></section>
      <section className="strata" aria-label="Four layers">{layers.map(([t, x, tone, art, alt], i) => <div key={t} data-touch className={`tone-${tone}`} style={{ "--i": i } as React.CSSProperties}><div className="wrap"><div><h2 className="giant">{t}</h2><p className="lede">{x}</p></div><Halftone name={art} alt={alt} /></div></div>)}</section>
      <section className="block wrap"><Head wide title="What it does all day" text="Four jobs, running quietly in the background." /><Jobs /></section>
      <section className="photo-band"><Photo name="nightline" alt="A line worker on a pole against the evening sky" sizes="100vw" className="drift" /><div className="wrap"><h2 className="display"><Words>When the signal drops, the power stays.</Words></h2></div></section>
      <section className="block tone-rain" data-touch>
        <div className="wrap"><Head title="Built to be open" text="No locked boxes. It works with the equipment you have, and the data stays yours." />
          <div className="open-kit"><Halftone name="controller" alt="A site controller with a small screen, switches and cables" /><dl>{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
        </div>
      </section>
    </>
  );
}
