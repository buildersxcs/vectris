"use client";
import { solutions } from "@/lib/content";
import { Btn } from "./Btn";
import { Flow } from "./Flow";
import { useSteps } from "./useSteps";

/** Pinned: scrolling moves through the services, so it works the same with a thumb, a wheel or a keyboard. */
export function SolutionStage() {
  const { at, section, go } = useSteps(solutions.length);
  const s = solutions[at];
  return (
    <section ref={section} className={`stage tone-${s.tone}`} aria-label="Solutions">
      <div className="stage-pin">
        <Flow name={s.flow} />
        <div className="wrap stage-in">
          <div key={s.id} className="stage-text"><p>{s.line}</p><Btn href={`/solutions#${s.id}`}>{s.name}</Btn></div>
          <ol className="stage-list">
            {solutions.map((x, i) => <li key={x.id}><button aria-current={i === at || undefined} onClick={() => go(i)}>{x.name}</button></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
