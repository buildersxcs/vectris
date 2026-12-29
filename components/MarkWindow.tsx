import { getImageProps } from "next/image";
import { dots, root } from "./Logo";

/** The logo as windows onto one photo: each dotted line becomes a row of portholes that drifts at its own pace as you scroll. */
export function MarkWindow({ photo, alt }: { photo: string; alt: string }) {
  const { props } = getImageProps({ src: `/photos/${photo}.jpg`, alt, width: 1920, height: 1280 });
  return (
    <svg className="mark-window" viewBox="0 4 100 90" role="img" aria-label={alt}>
      {[...dots, [root]].map((line, i) => (
        <g key={i} style={{ "--i": Math.abs(i - 2) } as React.CSSProperties}>
          <clipPath id={`line-${i}`}>{line.map(([x, y, r]) => <circle key={y} cx={x} cy={y} r={r} />)}</clipPath>
          <g clipPath={`url(#line-${i})`}><image href={props.src} x="-25" y="0" width="150" height="100" preserveAspectRatio="xMidYMid slice" /></g>
        </g>
      ))}
    </svg>
  );
}
