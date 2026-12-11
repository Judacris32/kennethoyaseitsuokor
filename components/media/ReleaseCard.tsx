import Image from "next/image";
import Link from "next/link";
import type { Release } from "@/content/releases";
import { yearLabel } from "@/content/releases";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/motion";

export function Cover({ release, sizes, className, priority }: { release: Release; sizes: string; className?: string; priority?: boolean }) {
  if (release.cover) {
    return (
      <Image
        src={release.cover}
        alt={`${release.title} cover art`}
        fill
        sizes={sizes}
        placeholder="blur"
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }
  // Typographic stand-in until the real artwork is supplied
  return (
    <div
      className={cn("absolute inset-0 flex flex-col justify-between overflow-hidden p-5", className)}
      style={{ background: "linear-gradient(160deg,#071B31 0%,#123D69 55%,#1E5BD6 100%)" }}
    >
      <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-marigold/40 blur-2xl" />
      <p className="relative text-[0.7rem] font-bold uppercase tracking-[0.25em] text-cream/70">Ojujucalaba</p>
      <p className="relative font-serif text-[2.4rem] italic leading-[0.95] text-cream">{release.title}</p>
    </div>
  );
}

export function ReleaseCard({ release, tone = "dark" }: { release: Release; tone?: "dark" | "light" }) {
  return (
    <Link
      href={`/music/${release.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl p-3 transition-all duration-500 ease-smooth hover:-translate-y-1.5",
        tone === "dark"
          ? "bg-cream/[0.06] ring-1 ring-inset ring-cream/10 hover:bg-cream/[0.1]"
          : "bg-white/70 shadow-card ring-1 ring-inset ring-ink/5 hover:bg-white"
      )}
    >
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-cobalt-deep">
        <Cover
          release={release}
          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
          className="transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
        />
        <span className="absolute bottom-3 right-3 grid h-11 w-11 translate-y-2 place-items-center rounded-full bg-marigold text-ink opacity-0 shadow-glow transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
          <Icon name="arrow" className="h-5 w-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] opacity-70">
          <span>{release.type}</span>
          <span aria-hidden>·</span>
          <span>{yearLabel(release)}</span>
        </div>
        <span aria-hidden className="mt-3 block h-[3px] w-8 rounded-full bg-marigold transition-all duration-500 group-hover:w-14" />
        <p className="mt-3 font-display text-xl font-bold leading-tight">{release.title}</p>
        <p className="mt-1 text-sm opacity-70">{release.with ? `with ${release.with}` : "Ojujucalaba"}</p>
      </div>
    </Link>
  );
}
