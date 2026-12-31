import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/Photo";
import { Say } from "@/components/Frame";
import { articles } from "@/lib/content";
export const metadata: Metadata = { title: "News", description: "Field notes on materials, storage, access and mini-grids from Vectris." };
export default function News() {
  return (
    <div className="wrap news">
      <Say level="h1" title="Field notes." text="What we are learning as we go." />
      <div className="news-list">{articles.map((a, i) => <Link key={a.slug} href={`/news/${a.slug}`}><Photo name={a.photo} alt={a.alt} sizes="(min-width: 900px) 58vw, 100vw" open="Read note" priority={!i} /><span className="mono">{a.topic}</span><h2 className="serif-title"><span>{a.title}</span></h2><p>{a.summary}</p></Link>)}</div>
    </div>
  );
}
