import Image from "next/image";
import Link from "next/link";
import { Btn } from "@/components/Btn";
import { Ground } from "@/components/Ground";
import { Head } from "@/components/Head";
import { Scene } from "@/components/Scene";
import { Lights } from "@/components/Lights";
import { Materials } from "@/components/Materials";
import { Photo } from "@/components/Photo";
import { SiteConsole } from "@/components/SiteConsole";
import { SolutionStage } from "@/components/SolutionStage";
import { Words } from "@/components/Words";
import { articles, care, hours, projects } from "@/lib/content";

const Inset = ({ name }: { name: string }) => <span className="inset"><Image src={`/photos/${name}.jpg`} alt="" fill sizes="180px" /></span>;

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-frame">
          <Ground preset="dawn" />
          <Scene />
          <div className="wrap hero-in">
            <h1 className="giant"><span className="line"><Words>Power, from</Words></span><span className="line"><Words>the ground up</Words></span></h1>
            <div className="hero-side" data-quiet>
              <p>We turn the earth’s own materials into steady power for people across Africa, and we plan for how they go back.</p>
              <div className="btns"><Btn href="/contact" tone="chalk">Start a project</Btn></div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap statement">
        <p className="serif-title">Everything that makes electricity <Inset name="hills" /> begins in the ground. Sand, copper, iron, clay. <Inset name="soil" /> We borrow them with care, and return them to people <Inset name="portrait" /> as light, cold, heat and work.</p>
      </section>

      <Materials />

      <section className="frame people">
        <Photo name="portrait" alt="A woman looking up towards the sky" sizes="(min-width: 900px) 50vw, 100vw" className="drift" />
        <div className="people-text tone-lichen">
          <h2 className="serif-display"><Words>The brief is always a person.</Words></h2>
          <ol>{hours.map((h) => <li key={h.time} data-in><span className="mono">{h.time}</span><span><b>{h.who}</b>{h.text}</span></li>)}</ol>
        </div>
      </section>

      <Lights />

      <SolutionStage />

      <section className="moss block">
        <div className="wrap">
          <Head title="The sun sets. The power stays." text="By day the sun runs the town and fills a battery. At night the battery takes over. Slide through the day to watch it happen."><Btn href="/technology" tone="chalk">How it works</Btn></Head>
          <SiteConsole />
        </div>
      </section>

      <section className="frame mosaic" aria-label="How we treat materials">
        <Photo name="river" alt="Braided river running through green land, seen from above" sizes="100vw" className="drift" />
        <h2 className="mosaic-title serif-display"><Words>Borrowed, not taken.</Words></h2>
        {care.map((c, i) => <div key={c.name} className={`tile tile-${i}`} data-in><h3>{c.name}</h3><p>{c.text}</p></div>)}
        <i className="tile-x x1" /><i className="tile-x x2" /><i className="tile-x x3" /><i className="tile-x x4" />
      </section>

      <section className="block">
        <div className="wrap"><Head wide title="Designed for real ground." text="Four reference designs, worked through with the numbers showing."><Btn href="/projects">All projects</Btn></Head></div>
        <ul className="strip" tabIndex={0} aria-label="Reference designs, scrolls sideways">
          {projects.map((p) => <li key={p.id}><Link href={`/projects#${p.id}`}><Photo name={p.photo} alt={p.alt} sizes="(min-width: 900px) 44vw, 82vw" open="See the design" /><span className="mono">{p.kind}</span><h3>{p.name}</h3><p>{p.setting}</p></Link></li>)}
        </ul>
      </section>

      <section className="wrap notes block no-top">
        <Head title="Field notes" text="What we are learning about storage, access and materials."><Btn href="/news">All notes</Btn></Head>
        <ul>{articles.map((a) => <li key={a.slug}><Link href={`/news/${a.slug}`}><span className="note-photo"><Image src={`/photos/${a.photo}.jpg`} alt="" fill sizes="220px" /></span><span className="note-title">{a.title}</span><span className="mono">{a.topic}</span></Link></li>)}</ul>
      </section>
    </>
  );
}
