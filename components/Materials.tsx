import { materials } from "@/lib/content";
import { Halftone } from "./Halftone";
import { Head } from "./Head";

/** Four panels on one baseline: the raw material as a dot picture, its name, and what it becomes. */
export function Materials() {
  return (
    <section className="materials wrap block no-top">
      <Head title="Four materials do most of the work." />
      <ul>
        {materials.map((m) => (
          <li key={m.name} className={`tone-${m.tone}`} data-touch>
            <Halftone name={m.photo} alt={m.alt} fit="cover" cell={4.2} />
            <div><h3>{m.name}</h3><p className="lede">{m.role}</p><p>{m.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
