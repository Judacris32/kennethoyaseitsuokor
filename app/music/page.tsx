import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { BrandBadge } from "@/components/ui/BrandBadge";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SpotifyEmbed } from "@/components/media/SpotifyEmbed";
import { Cover, ReleaseCard } from "@/components/media/ReleaseCard";
import { ARTIST_SPOTIFY, features, getRelease, releases, spotifyUrl } from "@/content/releases";
import { heroes } from "@/content/images";
import { socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Albums, EPs and singles by Ojujucalaba, from the In The Evening EP (2021) to NO BE OJUJU BE THAT? (2026). Stream on Spotify and watch the videos.",
};

export default function MusicPage() {
  const album = getRelease("no-be-ojuju-be-that")!;
  const ep = getRelease("in-the-evening")!;
  const singles = releases.filter((r) => r.type === "Single");

  return (
    <>
      <PageHero
        image={heroes.studio}
        alt="A recording studio at night with a condenser microphone and mixing desk"
        kicker="Discography"
        title="All the *music*"
        intro="Every release from his 2021 debut EP to the 2026 album, each with its own page, player and story."
        crumbs={[{ label: "Home", href: "/" }, { label: "Music" }]}
        objectPosition="30% center"
      >
        <a href={ARTIST_SPOTIFY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-marigold py-1.5 pl-5 pr-1.5 font-semibold text-ink transition-colors duration-500 hover:bg-cream">
          Follow on Spotify <BrandBadge brand="spotify" />
        </a>
      </PageHero>

      {/* Album */}
      <Section tone="marigold" deco="waves">
        <Container>
          <SectionHeading kicker="The album" title="NO BE OJUJU *BE THAT?*" intro={album.blurb} />
          <div className="mt-14 grid items-start gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Link href={`/music/${album.slug}`} className="group relative block aspect-square overflow-hidden rounded-4xl shadow-lift">
                <Cover release={album} sizes="(min-width: 1024px) 40vw, 100vw" className="transition-transform duration-[1.4s] ease-smooth group-hover:scale-105" />
              </Link>
            </Reveal>
            <div className="lg:col-span-7">
              <Reveal>
                <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {album.facts!.map((f) => (
                    <div key={f.label} className="rounded-2xl bg-ink/90 p-4 text-cream">
                      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-marigold">{f.label}</dt>
                      <dd className="mt-1.5 font-display text-lg font-bold leading-tight">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              <Reveal delay={0.1}>
                <SpotifyEmbed kind="album" id={album.spotify!.id} title={album.title} tall className="mt-6" />
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={spotifyUrl(album)} variant="ink" icon="spotify">
                    Open in Spotify
                  </Button>
                  <Button href={`/music/${album.slug}`} variant="ghost-dark">
                    Tracklist &amp; credits
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Singles */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            kicker="Singles"
            title="One song at a *time*"
            intro="From Love Is Blind in 2022 to his latest, Movie, Part 1 & 2. Tap any cover for the story behind it."
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {singles.map((r) => (
              <StaggerItem key={r.slug} className="h-full">
                <ReleaseCard release={r} tone="light" />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      {/* Where it started */}
      <Section tone="cobalt">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <Link href={`/music/${ep.slug}`} className="group relative block aspect-square overflow-hidden rounded-4xl shadow-lift">
                <Cover release={ep} sizes="(min-width: 1024px) 40vw, 100vw" />
              </Link>
            </Reveal>
            <div className="lg:col-span-7">
              <SectionHeading align="left" kicker="Where it started" title="In The *Evening*" className="max-w-none" />
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-cream/80">{ep.blurb}</p>
              </Reveal>
              <Reveal delay={0.2}>
                <ol className="mt-8 grid gap-3 sm:grid-cols-2">
                  {ep.tracks!.map((t, k) => (
                    <li key={t.title} className="flex items-center gap-4 rounded-2xl bg-ink/35 px-5 py-4 ring-1 ring-inset ring-cream/10">
                      <span className="font-display text-xl font-bold text-marigold">{k + 1}</span>
                      <span className="font-semibold">{t.title}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-8">
                  <Button href={`/music/${ep.slug}`}>About the EP</Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Features */}
      <Section tone="ink" deco="rays">
        <Container>
          <SectionHeading
            kicker="Featured on"
            title="Guest *verses*"
            intro="Records by other artists that carry his voice, including a cross-border link-up with South Africa’s Pretty Prince."
          />
          <StaggerGroup className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map((f) => (
              <StaggerItem key={f.title} className="h-full">
                <div className="flex h-full flex-col rounded-4xl bg-cream/[0.06] p-7 ring-1 ring-inset ring-cream/10">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-marigold text-ink">
                    <Icon name="mic" />
                  </span>
                  <p className="mt-6 font-display text-2xl font-extrabold">{f.title}</p>
                  <p className="mt-1 text-sm font-semibold text-marigold">{f.artist}</p>
                  <p className="mt-4 flex-1 leading-relaxed text-cream/70">{f.note}</p>
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold text-cream hover:text-marigold">
                      {f.linkLabel} <Icon name="arrow" className="h-4 w-4" />
                    </a>
                  ) : (
                    <p className="mt-6 text-sm text-cream/45">{f.year ? f.year : "Link coming soon"}</p>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      {/* Listen everywhere */}
      <Section tone="electric" tight>
        <Container className="text-center">
          <SectionHeading kicker="Listen" title="Wherever you *press play*" />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {socials.map((s) => (
                <Button key={s.label} href={s.href} variant="ghost-light" icon={s.brand}>
                  {s.label}
                </Button>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
