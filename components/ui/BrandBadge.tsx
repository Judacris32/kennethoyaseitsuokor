import { brandStyle, type Brand } from "@/lib/brand-icons";
import { Icon } from "./Icon";
import { cn } from "@/lib/motion";

/** Round badge in the platform's own colours with its official mark. */
export function BrandBadge({ brand, className, iconClassName }: { brand: Brand; className?: string; iconClassName?: string }) {
  const b = brandStyle[brand];
  return (
    <span
      className={cn("grid shrink-0 place-items-center rounded-full", className ?? "h-9 w-9")}
      style={{ background: b.bg, color: b.fg }}
      aria-hidden
    >
      <Icon name={brand} className={iconClassName ?? "h-[18px] w-[18px]"} />
    </span>
  );
}

/** Circular social link in brand colours (footer, menus). */
export function SocialLink({ brand, href, size = "md" }: { brand: Brand; href: string; size?: "md" | "lg" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={brandStyle[brand].label}
      className="rounded-full transition-transform duration-500 ease-smooth hover:-translate-y-1 hover:scale-105"
    >
      <BrandBadge
        brand={brand}
        className={size === "lg" ? "h-12 w-12" : "h-11 w-11"}
        iconClassName={size === "lg" ? "h-6 w-6" : "h-5 w-5"}
      />
    </a>
  );
}
