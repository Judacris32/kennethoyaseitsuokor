import type { ReactNode } from "react";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/motion";

/** Small label with short rules either side. */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center justify-center gap-3 text-[0.8rem] font-bold uppercase tracking-[0.22em] opacity-80", className)}>
      <span aria-hidden className="h-px w-7 bg-current opacity-60" />
      {children}
      <span aria-hidden className="h-px w-7 bg-current opacity-60" />
    </p>
  );
}

/**
 * Centred heading. Put the accent word(s) between *asterisks*:
 * title="Fresh *out*"
 */
export function SectionHeading({
  kicker,
  title,
  intro,
  className,
  align = "center",
  size = "md",
}: {
  kicker?: string;
  title: string;
  intro?: ReactNode;
  className?: string;
  align?: "center" | "left";
  size?: "md" | "lg";
}) {
  return (
    <div className={cn(align === "center" ? "mx-auto text-center" : "text-left", "max-w-3xl", className)}>
      {kicker && (
        <Reveal>
          <Kicker className={align === "left" ? "justify-start" : undefined}>{kicker}</Kicker>
        </Reveal>
      )}
      <h2
        className={cn(
          "mt-5 font-display font-bold text-balance",
          size === "lg" ? "text-display-lg" : "text-display-md"
        )}
      >
        <SplitWords text={title} accentClass="accent-auto" />
      </h2>
      {intro && (
        <Reveal delay={0.15}>
          <div className={cn("mt-6 text-lg leading-relaxed opacity-80 text-pretty", align === "center" && "mx-auto max-w-2xl")}>
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  );
}
