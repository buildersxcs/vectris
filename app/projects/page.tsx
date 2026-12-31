import type { Metadata } from "next";
import { Top } from "@/components/Frame";
import { Halftone } from "@/components/Halftone";
import { Photo } from "@/components/Photo";
import { ProjectList } from "@/components/ProjectList";
export const metadata: Metadata = { title: "Projects", description: "Reference designs for a mini-grid, a hospital, a mine and an industrial substation, with the numbers behind them." };
export default function Projects() {
  return (
    <>
      <Top shape="flip" title="Every place asks differently." text="Four designs, ready to scope.">
        <Photo name="mist" alt="Wind turbines on green hills above low mist" sizes="(min-width: 860px) 74vw, 100vw" priority />
        <div className="dots-panel"><Halftone name="lines" cell={2.4} /></div>
        <p className="note">Complete concepts we use to scope real work. None of them has been built yet.</p>
      </Top>
      <ProjectList />
    </>
  );
}
