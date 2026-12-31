"use client";
import { useState } from "react";
import { projects } from "@/lib/content";
import { Photo } from "./Photo";

const kinds = ["All", ...new Set(projects.map((p) => p.kind))];

export function ProjectList() {
  const [kind, setKind] = useState("All");
  return (
    <div className="block projects">
      <div className="filters" role="group" aria-label="Filter by type">{kinds.map((k) => <button key={k} aria-pressed={k === kind} onClick={() => setKind(k)}>{k}</button>)}</div>
      {/* Hidden, not removed, so a photo that has already been revealed stays revealed. */}
      {projects.map((p, i) => (
        <article key={p.id} id={p.id} className="project" hidden={kind !== "All" && p.kind !== kind}>
          <Photo name={p.photo} alt={p.alt} sizes="(min-width: 900px) 62vw, 100vw" reveal priority={i < 2} />
          <div className="project-text">
            <p className="mono"><span className="tag">Reference design</span>{p.kind}</p>
            <h2 className="title">{p.name}</h2>
            <p className="soft">{p.setting}</p>
            <p>{p.text}</p>
            <dl className="figures">{p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          </div>
        </article>
      ))}
    </div>
  );
}
