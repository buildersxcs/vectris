import { Btn } from "@/components/Btn";
import { Ground } from "@/components/Ground";
import { PageHero } from "@/components/PageHero";
export default function NotFound() {
  return <><PageHero layout="over" title={["Nothing", "planted here"]} text="The page has moved or never existed."><Ground preset="leaf" field={0.8} /></PageHero><div className="wrap lost"><Btn href="/">Back to the start</Btn></div></>;
}
