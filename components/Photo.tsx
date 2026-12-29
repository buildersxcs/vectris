import Image from "next/image";
import { Arrow } from "./Btn";

/** `reveal` opens the photo in five upright bars, like the logo. `open` puts an arrow tile in the corner that unfolds to these words when the link is hovered. */
export function Photo({ name, alt, sizes, className = "", reveal = false, open, priority = false }: { name: string; alt: string; sizes: string; className?: string; reveal?: boolean; open?: string; priority?: boolean }) {
  return (
    <div className={`photo ${className}`} data-in={reveal || undefined}>
      <Image src={`/photos/${name}.jpg`} alt={alt} fill sizes={sizes} loading={priority ? "eager" : "lazy"} />
      {reveal && <div className="bars" aria-hidden="true">{[2, 1, 0, 1, 2].map((far, i) => <i key={i} style={{ "--far": far } as React.CSSProperties} />)}</div>}
      {open && <span className="open-tile" aria-hidden="true"><span><span>{open}</span></span><Arrow /></span>}
    </div>
  );
}
