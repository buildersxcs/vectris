"use client";
import Image from "next/image";
import { useState } from "react";
import { sectors } from "@/lib/content";

/** Six upright photos, one open at a time. Pick one to widen it, or to deepen it on a phone. */
export function Sectors() {
  const [at, setAt] = useState(0);
  return (
    <div className="sectors">
      {sectors.map((s, i) => (
        <div key={s.name} className={`sector ${i === at ? "open" : ""}`}>
          <Image src={`/photos/${s.photo}.jpg`} alt="" fill sizes="(min-width: 861px) 60vw, 100vw" />
          <div className="sector-text"><h3>{s.name}</h3><p>{s.need}</p><p className="mono">{s.fit}</p></div>
          <button type="button" aria-expanded={i === at} onClick={() => setAt(i)}><span>{s.name}</span></button>
        </div>
      ))}
    </div>
  );
}
