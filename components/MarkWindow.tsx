import { getImageProps } from "next/image";
import { bars } from "./Logo";

/** The logo as five tall windows onto one photo. Each bar moves at its own pace as you scroll. */
export function MarkWindow({ photo, alt }: { photo: string; alt: string }) {
  const { props } = getImageProps({ src: `/photos/${photo}.jpg`, alt, width: 1920, height: 1280 });
  return (
    <svg className="mark-window" viewBox="0 0 26 24" role="img" aria-label={alt}>
      {bars.map((d, i) => (
        <g key={d} style={{ "--i": Math.abs(i - 2) } as React.CSSProperties}>
          <clipPath id={`bar-${i}`}><path d={d} /></clipPath>
          <g clipPath={`url(#bar-${i})`}><image href={props.src} x="-5" y="-1" width="36" height="25" preserveAspectRatio="xMidYMid slice" /></g>
        </g>
      ))}
    </svg>
  );
}
