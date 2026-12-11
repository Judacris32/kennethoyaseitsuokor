import type { ReactNode } from "react";
import { cn } from "@/lib/motion";

export type Tone = "cream" | "sand" | "marigold" | "cobalt" | "ink" | "electric";
type Deco = "none" | "glow" | "waves" | "rays";

const toneClass: Record<Tone, string> = {
  cream: "bg-cream text-ink tone-light",
  sand: "bg-sand text-ink tone-light",
  marigold: "bg-marigold text-ink tone-gold",
  cobalt: "bg-cobalt text-cream tone-dark",
  ink: "bg-ink text-cream tone-dark",
  electric: "bg-[linear-gradient(135deg,#0B2A4A_0%,#123D69_45%,#1E5BD6_100%)] text-cream tone-dark",
};

const glowColor: Record<Tone, [string, string]> = {
  cream: ["rgba(242,169,0,0.22)", "rgba(30,91,214,0.12)"],
  sand: ["rgba(242,169,0,0.28)", "rgba(217,72,15,0.12)"],
  marigold: ["rgba(255,236,170,0.65)", "rgba(217,72,15,0.25)"],
  cobalt: ["rgba(30,91,214,0.45)", "rgba(242,169,0,0.16)"],
  ink: ["rgba(242,169,0,0.18)", "rgba(30,91,214,0.25)"],
  electric: ["rgba(93,139,240,0.4)", "rgba(242,169,0,0.2)"],
};

/** Vertical rhythm + tone + decoration defined once. */
export function Section({
  children,
  tone = "cream",
  deco = "glow",
  className,
  id,
  tight,
}: {
  children: ReactNode;
  tone?: Tone;
  deco?: Deco;
  className?: string;
  id?: string;
  tight?: boolean;
}) {
  const [a, b] = glowColor[tone];
  return (
    <section
      id={id}
      className={cn(
        "relative isolate overflow-hidden",
        tight ? "py-16 sm:py-20" : "py-20 sm:py-28 lg:py-32",
        toneClass[tone],
        className
      )}
    >
      {deco === "glow" && (
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div
            className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full blur-3xl"
            style={{ background: a }}
          />
          <div
            className="absolute -bottom-48 -right-32 h-[30rem] w-[30rem] rounded-full blur-3xl"
            style={{ background: b }}
          />
        </div>
      )}
      {deco === "waves" && (
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-56 w-full opacity-60"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
        >
          <path d="M0 140C240 70 420 200 720 140S1200 60 1440 120V220H0Z" fill={a} />
          <path d="M0 180C300 120 520 220 800 170S1220 110 1440 160V220H0Z" fill={b} />
        </svg>
      )}
      {deco === "rays" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-70"
          style={{
            background: `conic-gradient(from 200deg at 50% -10%, transparent 0deg, ${a} 18deg, transparent 40deg, ${b} 62deg, transparent 90deg, ${a} 120deg, transparent 150deg)`,
            maskImage: "radial-gradient(ellipse at top, #000 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at top, #000 20%, transparent 70%)",
          }}
        />
      )}
      {children}
    </section>
  );
}
