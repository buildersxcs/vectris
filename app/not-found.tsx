import { Btn } from "@/components/Btn";
import { Top } from "@/components/Frame";
import { Ground } from "@/components/Ground";
export default function NotFound() {
  return <Top shape="solo" title="Nothing planted here." text="The page has moved or never existed." action={<Btn href="/">Back to the start</Btn>}><div><Ground preset="copper" field={0.8} /></div></Top>;
}
