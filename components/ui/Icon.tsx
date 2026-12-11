import type { SVGProps } from "react";
import { brandPaths, isBrand } from "@/lib/brand-icons";

export type IconName =
  | "arrow"
  | "play"
  | "copy"
  | "check"
  | "mail"
  | "close"
  | "left"
  | "right"
  | "external"
  | "calendar"
  | "pin"
  | "clock"
  | "spotify"
  | "youtube"
  | "instagram"
  | "audiomack"
  | "trophy"
  | "news"
  | "mic";

const paths: Record<Exclude<IconName, "spotify" | "youtube" | "instagram" | "audiomack">, JSX.Element> = {
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  play: <path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" stroke="none" />,
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M5 15V6.5A1.5 1.5 0 0 1 6.5 5H15" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  left: <path d="M15 5 8 12l7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  external: <path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  trophy: (
    <>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4Z" />
      <path d="M7 6H4.5v1A3.5 3.5 0 0 0 8 10.5M17 6h2.5v1a3.5 3.5 0 0 1-3.5 3.5M12 13v4M8.5 20h7M9.5 17h5" />
    </>
  ),
  news: (
    <>
      <path d="M4 5.5h12.5V19A1.5 1.5 0 0 0 18 20.5H6A2 2 0 0 1 4 18.5V5.5Z" />
      <path d="M16.5 9H20v9.5a2 2 0 0 1-2 2M7.5 9h5.5M7.5 12.5h5.5M7.5 16h3.5" />
    </>
  ),
  mic: (
    <>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5", ...rest }: { name: IconName } & SVGProps<SVGSVGElement>) {
  if (isBrand(name)) {
    // Official brand mark, filled
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className} {...rest}>
        <path d={brandPaths[name]} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
      {...rest}
    >
      {paths[name as keyof typeof paths]}
    </svg>
  );
}
