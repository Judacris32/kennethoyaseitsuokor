import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section, type Tone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { award, press } from "@/content/press";
import { shows } from "@/content/shows";
import { spotifyRecap } from "@/content/site";
import { heroes } from "@/content/images";
import { cn } from "@/lib/motion";

/* ---------- Numbers ---------- */
export function StatsBand({ tone = "marigold" }: { tone?: Tone }) {
  return (
    <Section tone={tone} deco="waves">
      <Container>
        <SectionHeading
          kicker="On Spotify"
          title="The numbers *so far*"
          intro="Real listeners, in real places. These figures come straight from his Spotify recap."
        />
        <StaggerGroup className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
          {spotifyRecap.stats.map((s) => (
            <StaggerItem key={s.label}>
              <div className="flex h-full flex-col items-center justify-center rounded-3xl bg-ink px-4 py-9 text-center text-cream shadow-lift sm:py-11">
                <p className="font-display text-[clamp(2.6rem,6vw,4.4rem)] font-extrabold leading-none text-marigold">
                  <CountUp value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </p>
                <p className="mt-3 text-sm font-bold uppercase tracking-[0.18em] text-cream/75">{s.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <Reveal delay={0.2}>
          <p className="mt-10 text-center text-[0.95rem] font-semibold">
            His most-played song, <Link href="/music/london" className="underline decoration-2 underline-offset-4 hover:text-cobalt">LONDON</Link>, has passed 87,000 plays on Spotify.
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ---------- Award spotlight ---------- */
export function AwardSpotlight({ tone = "ink", showLink = true }: { tone?: Tone; showLink?: boolean }) {
  return (
    <Section tone={tone} deco="rays">
      <Container>
        <SectionHeading kicker="Recognition" title="Best new in *Afro-fusion*" />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative isolate flex h-full min-h-[24rem] flex-col justify-end overflow-hidden rounded-4xl p-7 sm:p-10">
              <Image src={heroes.press} alt="" fill sizes="(min-width: 1024px) 58vw, 100vw" placeholder="blur" className="-z-20 object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
              <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-marigold px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-ink">
                <Icon name="trophy" className="h-4 w-4" /> Winner · {award.year}
              </span>
              <p className="font-display text-[clamp(2rem,4.2vw,3.4rem)] font-extrabold leading-[1]">{award.title}</p>
              <p className="mt-3 text-lg text-cream/80">
                {award.body}, {award.edition} · {award.venue}
              </p>
            </div>
          </Reveal>
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col gap-4">
              {award.steps.map((s, i) => (
                <Reveal key={s.title} delay={0.1 * i} as="div">
                  <div className="rounded-3xl bg-cream/[0.06] p-6 ring-1 ring-inset ring-cream/10">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-marigold">{s.date}</p>
                    <p className="mt-2 font-display text-xl font-bold">{s.title}</p>
                    <p className="mt-1.5 leading-relaxed text-cream/70">{s.text}</p>
                  </div>
                </Reveal>
              ))}
              {showLink && (
                <Reveal delay={0.35}>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button href="/press" variant="gold">
                      Read the coverage
                    </Button>
                    <Button href={award.source} variant="ghost-light" icon="external">
                      GMA winners list
                    </Button>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ---------- Press cards ---------- */
const pressTone = {
  marigold: "bg-marigold text-ink",
  cobalt: "bg-cobalt text-cream",
  cream: "bg-white text-ink ring-1 ring-inset ring-ink/10",
};

export function PressCards({ limit }: { limit?: number }) {
  const items = limit ? press.slice(0, limit) : press;
  return (
    <StaggerGroup className={cn("grid gap-5", items.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
      {items.map((p) => (
        <StaggerItem key={p.href} className="h-full">
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className={cn(
              "group flex h-full flex-col rounded-4xl p-7 shadow-card transition-transform duration-500 ease-smooth hover:-translate-y-1.5 sm:p-8",
              pressTone[p.tone]
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.18em] opacity-75">{p.tag}</span>
              <span className="grid h-10 w-10 place-items-center rounded-full ring-1 ring-inset ring-current transition-transform duration-500 group-hover:rotate-45">
                <Icon name="arrow" className="h-4 w-4" />
              </span>
            </div>
            <p className="mt-8 font-display text-2xl font-extrabold">{p.outlet}</p>
            <p className="mt-3 font-serif text-[1.45rem] italic leading-snug">{p.title}</p>
            <p className="mt-4 flex-1 leading-relaxed opacity-80">{p.summary}</p>
            <div aria-hidden className="mt-6 h-px bg-current opacity-20" />
            <p className="pt-4 text-sm font-semibold opacity-80">
              {p.author} · {p.date}
            </p>
          </a>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

/* ---------- Shows ---------- */
export function ShowCards({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <StaggerGroup className="grid gap-5 md:grid-cols-3">
      {shows.map((s) => (
        <StaggerItem key={s.slug} className="h-full">
          <article
            className={cn(
              "group flex h-full flex-col overflow-hidden rounded-4xl",
              tone === "dark" ? "bg-cream/[0.06] ring-1 ring-inset ring-cream/10" : "bg-white shadow-card"
            )}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={s.flyer}
                alt={`${s.name} flyer`}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                placeholder="blur"
                className="object-cover object-top transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
              />
              <div className="absolute left-4 top-4 rounded-2xl bg-marigold px-3.5 py-2 text-center text-ink shadow-glow">
                <p className="font-display text-2xl font-extrabold leading-none">{s.day}</p>
                <p className="text-xs font-bold uppercase tracking-[0.14em]">{s.month}</p>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-marigold">{s.billing}</p>
              <h3 className="mt-2 font-display text-xl font-bold leading-tight">{s.name}</h3>
              <p className="mt-2 flex items-center gap-2 text-sm opacity-75">
                <Icon name="pin" className="h-4 w-4 shrink-0" />
                {s.venue.startsWith("[") ? s.city : `${s.venue}, ${s.city}`}
              </p>
              <p className="mt-1 text-sm opacity-60">Presented by {s.presenter}</p>
            </div>
          </article>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
