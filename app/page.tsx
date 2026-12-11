import Image from "next/image";
import Link from "next/link";
import { HomeHero } from "@/components/sections/HomeHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { SpotifyEmbed } from "@/components/media/SpotifyEmbed";
import { ReleaseCard } from "@/components/media/ReleaseCard";
import { VideoCard } from "@/components/media/VideoPlayer";
import {
  AwardSpotlight,
  PressCards,
  ShowCards,
  StatsBand,
} from "@/components/sections/Shared";
import { getRelease, releases, spotifyUrl } from "@/content/releases";
import { videos } from "@/content/videos";
import { photos } from "@/content/images";
import { genres } from "@/content/site";

export default function HomePage() {
  const album = getRelease("no-be-ojuju-be-that")!;
  const latest = getRelease("movie-part-1-and-2")!;
  const picks = ["apology", "london", "how-far", "12-oclock"].map((s) => getRelease(s)!);
  const [featured, ...rest] = videos;

  return (
    <>
      <HomeHero />

      {/* New music */}
      <Section tone="cream">
        <Container>
          <SectionHeading
            kicker="New music"
            title="Fresh *out*"
            intro="A seven-track album that opens with his biggest song, and a brand-new single on its heels."
          />
          <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <Reveal>
                <Link href={`/music/${album.slug}`} className="group relative block">
                  <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-marigold/40 blur-2xl transition-opacity duration-700 group-hover:opacity-80" />
                  <div className="relative aspect-square overflow-hidden rounded-4xl shadow-lift">
                    <Image
                      src={album.cover!}
                      alt={`${album.title} album cover`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.4s] ease-smooth group-hover:scale-105"
                    />
                  </div>
                </Link>
              </Reveal>
              <Reveal delay={0.15}>
                <Link
                  href={`/music/${latest.slug}`}
                  className="group mt-5 flex items-center gap-4 rounded-3xl bg-ink p-3 pr-5 text-cream transition-colors duration-500 hover:bg-cobalt"
                >
                  <span className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={latest.cover!} alt="" fill sizes="80px" className="object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-xs font-bold uppercase tracking-[0.18em] text-marigold">Just dropped</span>
                    <span className="mt-1 block font-display text-lg font-bold leading-tight">{latest.title}</span>
                    <span className="block text-sm text-cream/65">New single</span>
                  </span>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-marigold text-ink transition-transform duration-500 group-hover:rotate-45">
                    <Icon name="arrow" className="h-4 w-4" />
                  </span>
                </Link>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-ink/60">Album · {album.date}</p>
                <h3 className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] font-extrabold leading-[0.95]">{album.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/75">{album.blurb}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <ol className="mt-8 grid gap-x-8 sm:grid-cols-2">
                  {album.tracks!.map((t, k) => (
                    <li key={t.title} className="flex items-baseline gap-4 border-b border-ink/10 py-3">
                      <span className="w-6 text-sm font-bold tabular-nums text-ink/40">{k + 1}</span>
                      <span className="flex-1">
                        <span className="font-semibold">{t.title}</span>
                        {t.with && <span className="block text-sm text-ink/55">with {t.with}</span>}
                      </span>
                      <span className="text-sm tabular-nums text-ink/50">{t.length}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={0.2}>
                <SpotifyEmbed kind="album" id={album.spotify!.id} title={album.title} className="mt-8" />
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href={spotifyUrl(album)} variant="ink" icon="spotify">
                    Play the album
                  </Button>
                  <Button href={`/music/${album.slug}`} variant="ghost-dark">
                    Album details
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Meet Ojuju */}
      <Section tone="cobalt">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <ImageReveal
                src={photos.bluePortrait}
                alt="Ojujucalaba in shades, head lowered, lit in deep blue"
                className="aspect-[4/5] rounded-4xl shadow-lift"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <div className="lg:col-span-7">
              <SectionHeading
                align="left"
                kicker="Meet the artist"
                title="Who is *Ojuju?*"
                className="max-w-none"
              />
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-cream/80">
                  Ojujucalaba is the stage name of Kenneth Oyase Itsuokor, a Nigerian singer, songwriter and recording
                  artist. He doesn&apos;t pick one lane. His records move between Afrobeats bounce, hip-hop bars,
                  melodic trap and Amapiano grooves, and keep coming back to the things people actually live with:
                  money, hustle, love and the way the mind works.
                </p>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="mt-8 flex gap-5 rounded-3xl bg-ink/40 p-6 ring-1 ring-inset ring-cream/10">
                  <LogoMark className="h-20 shrink-0 text-marigold" />
                  <div>
                    <p className="font-display text-lg font-bold">About the name</p>
                    <p className="mt-1.5 leading-relaxed text-cream/75">
                      He describes Ojujucalaba as an African, Nigerian take on a ghost, a deity and a masquerade. The
                      raffia figure in his logo comes straight from that idea.
                    </p>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.3}>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {genres.map((g) => (
                    <li key={g.name} className="rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-cream/15">
                      {g.name}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/about">His story</Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <StatsBand />

      <AwardSpotlight />

      {/* Releases */}
      <Section tone="cream" deco="glow">
        <Container>
          <SectionHeading
            kicker="The catalogue"
            title="Pick a *track*"
            intro="A few records worth starting with. Every one has its own page with the story, the video and a player."
          />
          <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {picks.map((r) => (
              <StaggerItem key={r.slug} className="h-full">
                <ReleaseCard release={r} tone="light" />
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/music" variant="ink">
              All {releases.length} releases
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Videos */}
      <Section tone="electric">
        <Container>
          <SectionHeading kicker="Videos" title="Press *play*" intro="Official videos and visualisers from his YouTube channel." />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            <Reveal className="h-full lg:col-span-2 lg:row-span-2">
              <VideoCard video={featured} featured className="h-full [&>span:first-child]:h-full" />
            </Reveal>
            {rest.slice(0, 2).map((v, k) => (
              <Reveal key={v.id} delay={0.1 * (k + 1)}>
                <VideoCard video={v} />
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/videos" variant="cream">
              See all videos
            </Button>
          </Reveal>
        </Container>
      </Section>

      {/* Live */}
      <Section tone="cobalt">
        <Container>
          <SectionHeading kicker="Live" title="Lately on *stage*" intro="From a beach festival in Lekki to live nights across Lagos." />
          <div className="mt-14">
            <ShowCards />
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/live">All shows</Button>
          </Reveal>
        </Container>
      </Section>

      {/* Press */}
      <Section tone="cream">
        <Container>
          <SectionHeading kicker="In the press" title="What they’re *saying*" />
          <div className="mt-14">
            <PressCards />
          </div>
          <Reveal className="mt-12 flex justify-center">
            <Button href="/press" variant="ink">
              Press &amp; recognition
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
