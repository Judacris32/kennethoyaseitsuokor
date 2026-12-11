import { LOGO_PATH, LOGO_VIEWBOX } from "@/lib/logo-path";
import { cn } from "@/lib/motion";

export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={cn("h-8 w-auto", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <path fill="currentColor" fillRule="evenodd" d={LOGO_PATH} />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display font-extrabold uppercase tracking-[0.08em]", className)}>Ojujucalaba</span>
  );
}
