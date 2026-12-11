import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import { cn } from "@/lib/motion";
import { brandStyle, isBrand } from "@/lib/brand-icons";

type Variant = "gold" | "ink" | "cream" | "ghost-light" | "ghost-dark" | "cobalt";

const styles: Record<Variant, { btn: string; badge: string }> = {
  gold: {
    btn: "bg-marigold text-ink hover:bg-cream",
    badge: "bg-ink text-marigold group-hover:bg-cobalt group-hover:text-cream",
  },
  ink: {
    btn: "bg-ink text-cream hover:bg-cobalt",
    badge: "bg-marigold text-ink group-hover:bg-cream",
  },
  cream: {
    btn: "bg-cream text-ink hover:bg-marigold",
    badge: "bg-ink text-cream group-hover:bg-cobalt",
  },
  cobalt: {
    btn: "bg-cobalt text-cream hover:bg-ink",
    badge: "bg-marigold text-ink group-hover:bg-cream",
  },
  "ghost-light": {
    btn: "bg-white/5 text-cream ring-1 ring-inset ring-cream/30 backdrop-blur hover:bg-cream hover:text-ink",
    badge: "bg-cream/15 text-cream group-hover:bg-ink group-hover:text-cream",
  },
  "ghost-dark": {
    btn: "bg-transparent text-ink ring-1 ring-inset ring-ink/25 hover:bg-ink hover:text-cream",
    badge: "bg-ink/10 text-ink group-hover:bg-marigold group-hover:text-ink",
  },
};

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  icon?: IconName;
  external?: boolean;
  className?: string;
  size?: "md" | "lg";
  ariaLabel?: string;
};

/** Pill button with a round arrow badge that rotates on hover. */
export function Button({
  children,
  href,
  onClick,
  variant = "gold",
  icon = "arrow",
  external,
  className,
  size = "md",
  ariaLabel,
}: Props) {
  const s = styles[variant];
  const brand = isBrand(icon) ? brandStyle[icon] : null;
  const cls = cn(
    "group inline-flex items-center gap-3 rounded-full font-semibold transition-colors duration-500 ease-smooth",
    size === "lg" ? "py-2 pl-7 pr-2 text-base" : "py-1.5 pl-5 pr-1.5 text-[0.95rem]",
    s.btn,
    className
  );
  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      <span
        className={cn(
          "grid place-items-center rounded-full transition-all duration-500 ease-smooth",
          size === "lg" ? "h-11 w-11" : "h-9 w-9",
          !brand && s.badge
        )}
        style={brand ? { background: brand.bg, color: brand.fg } : undefined}
      >
        <Icon
          name={icon}
          className={cn(
            "h-[18px] w-[18px] transition-transform duration-500 ease-smooth",
            icon === "arrow" && "group-hover:rotate-45"
          )}
        />
      </span>
    </>
  );
  if (href) {
    if (external || href.startsWith("http") || href.startsWith("mailto")) {
      return (
        <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={ariaLabel}>
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
