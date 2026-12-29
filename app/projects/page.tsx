import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ProjectList } from "@/components/ProjectList";
export const metadata: Metadata = { title: "Projects", description: "Reference designs for a mini-grid, a hospital, a mine and an industrial substation, with the numbers behind them." };
export default function Projects() {
  return (
    <>
      <PageHero layout="over" title={["Every place", "asks differently"]} text="These are reference designs: complete concepts we use to scope real work, before anyone breaks ground.">
        <Photo name="mist" alt="Wind turbines on green hills above low mist" sizes="100vw" priority />
      </PageHero>
      <ProjectList />
    </>
  );
}
