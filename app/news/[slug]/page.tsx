import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Photo } from "@/components/Photo";
import { Words } from "@/components/Words";
import { articles } from "@/lib/content";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));
const find = async (params: Props["params"]) => { const { slug } = await params; return articles.findIndex((a) => a.slug === slug); };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articles[await find(params)];
  return a ? { title: a.title, description: a.summary } : {};
}
export default async function Article({ params }: Props) {
  const i = await find(params);
  if (i < 0) notFound();
  const a = articles[i], next = articles[(i + 1) % articles.length];
  return (
    <article className="wrap article">
      <p className="mono"><Link href="/news">News</Link> / {a.topic}</p>
      <div className="article-top"><h1 className="serif-display"><Words>{a.title}</Words></h1><p className="lede">{a.summary}</p></div>
      <Photo name={a.photo} alt={a.alt} sizes="100vw" priority />
      <div className="prose">{a.body.map(([h, t]) => <section key={t}>{h && <h2>{h}</h2>}<p>{t}</p></section>)}</div>
      <Link href={`/news/${next.slug}`} className="next-note"><Photo name={next.photo} alt="" sizes="(min-width: 900px) 56vw, 100vw" open="Read note" /><div><span>Next note</span><span className="serif-title">{next.title}</span></div></Link>
    </article>
  );
}
