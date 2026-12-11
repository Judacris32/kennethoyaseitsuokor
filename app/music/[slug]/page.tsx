import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";
import { SpotifyEmbed } from "@/components/media/SpotifyEmbed";
import { Cover, ReleaseCard } from "@/components/media/ReleaseCard";
import { VideoCard } from "@/components/media/VideoPlayer";
import { releases, getRelease, spotifyUrl, yearLabel } from "@/content/releases";
import { videos } from "@/content/videos";

export function generateStaticParams() {
  return releases.map((r) => ({ slug: r.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = getRelease(params.slug);
  if (!r) return {};
  return {
    title: `${r.title} (${r.type})`,
    description: `${r.title} by Ojujucalaba${r.with ? ` with ${r.with}` : ""}. ${r.blurb}`.slice(0, 158),
    openGraph: r.cover ? { images: [{ url: r.cover.src, width: 640, height: 640 }] } : undefined,
  };
}

export default function ReleasePage({ params }: { params: { slug: string } }) {
  const r = getRelease(params.slug);
  if (!r) notFound();
  const video = r.youtubeId ? videos.find((v) => v.id === r.youtubeId) : undefined;
  const idx = releases.findIndex((x) => x.slug === r.slug);
  const more = [1, 2, 3, 4].map((o) => releases[(idx + o) % releases.length]);

  const facts = [
    { label: "Type", value: r.type },
    { label: "Year", value: r.date ?? yearLabel(r) },
    ...(r.length ? [{ label: "Length", value: r.length }] : []),
    ...(r.with ? [{ label: "With", value: r.with }] : []),
    ...(r.facts ?? []).filter((f) => !["Released", "Tracks", "Running time", "Features"].includes(f.label)),
  ];

  return (
    <>
      {/* Hero: blurred cover wash with the artwork centred */}
      <section className="tone-dark relative isolate overflow-hidden bg-cobalt-deep pb-20 pt-32 text-cream sm:pt-40">
        {r.cover && (
          <Image src={r.cover} alt="" fill priority sizes="100vw" className="-z-20 scale-125 object-cover opacity-60 blur-3xl" />
        )}
        <div aria-hidden className="absolute inset-0 -z-10" style={{ background: `radial-gradient(ellipse at 50% 30%, ${r.accent}55 0%, rgba(7,12,20,0.75) 55%, #0B0B0B 100%)` }} />
        <Container className="text-center">
          <nav aria-label="Breadcrumb" className="mb-8 flex justify-center">
            <ol className="inline-flex items-center gap-2 rounded-full bg-ink/40 px-4 py-1.5 text-sm text-cream/80 ring-1 ring-inset ring-cream/15 backdrop-blur">
              <li><Link href="/" className="hover:text-marigold">Home</Link></li>
              <li className="text-cream/40">/</li>
              <li><Link href="/music" className="hover:text-marigold">Music</Link></li>
              <li className="text-cream/40">/</li>
              <li aria-current="page" className="max-w-[12rem] truncate text-cream">{r.title}</li>
            </ol>
          </nav>
          <Reveal>
            <div className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-hidden rounded-4xl shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)] ring-1 ring-cream/10 sm:max-w-[26rem]">
              <Cover release={r} sizes="420px" priority />
            </div>
          </Reveal>
          <p className="mt-10 text-sm font-bold uppercase tracking-[0.24em] text-marigold">
            {r.type} · {yearLabel(r)}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-display text-display-lg font-extrabold text-balance">
            <SplitWords text={r.title} immediate delay={0.2} />
          </h1>
          <p className="mt-3 text-lg text-cream/75">Ojujucalaba{r.with ? ` with ${r.with}` : ""}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href={spotifyUrl(r)} icon="spotify" size="lg">
              {r.spotify ? "Listen on Spotify" : "Find him on Spotify"}
            </Button>
            <Button href="/music" variant="ghost-light" size="lg">
              All music
            </Button>
          </div>
        </Container>
      </section>

      {/* Story + facts */}
      <Section tone="cream">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading align="left" kicker="The story" title="About this *release*" className="max-w-none" />
              <Reveal delay={0.1}>
                <p className="mt-6 text-xl leading-relaxed text-ink/80">{r.blurb}</p>
              </Reveal>
              {r.spotify && (
                <Reveal delay={0.2}>
                  <SpotifyEmbed kind={r.spotify.kind} id={r.spotify.id} title={r.title} tall={r.spotify.kind === "album" && (r.tracks?.length ?? 0) > 1} className="mt-10" />
                </Reveal>
              )}
            </div>
            <div className="lg:col-span-5">
              <Reveal>
                <dl className="grid grid-cols-2 gap-3">
                  {facts.map((f) => (
                    <div key={f.label} className="rounded-3xl bg-white p-5 shadow-card">
                      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-ink/50">{f.label}</dt>
                      <dd className="mt-1.5 font-display text-lg font-bold leading-tight">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
              {r.tracks && (
                <Reveal delay={0.1}>
                  <div className="mt-6 rounded-4xl bg-ink p-6 text-cream sm:p-7">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-marigold">Tracklist</p>
                    <ol className="mt-4">
                      {r.tracks.map((t, k) => (
                        <li key={t.title} className="flex items-baseline gap-4 border-b border-cream/10 py-3 last:border-0">
                          <span className="w-5 text-sm font-bold tabular-nums text-cream/40">{k + 1}</span>
                          <span className="flex-1">
                            <span className="font-semibold">{t.title}</span>
                            {t.with && <span className="block text-sm text-cream/55">with {t.with}</span>}
                          </span>
                          {t.length && <span className="text-sm tabular-nums text-cream/50">{t.length}</span>}
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              )}
              {r.credits && (
                <Reveal delay={0.15}>
                  <div className="mt-6 rounded-3xl bg-sand p-6">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-ink/60">Credits</p>
                    <ul className="mt-3 space-y-1.5 font-medium">
                      {r.credits.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>
          </div>
        </Container>
      </Section>

      {video && (
        <Section tone="electric">
          <Container>
            <SectionHeading kicker={video.kind} title="Watch the *video*" />
            <Reveal className="mx-auto mt-12 max-w-4xl">
              <VideoCard video={video} featured />
            </Reveal>
          </Container>
        </Section>
      )}

      <Section tone={video ? "sand" : "cobalt"}>
        <Container>
          <SectionHeading kicker="Keep listening" title="More from *Ojuju*" />
          <StaggerGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {more.map((m) => (
              <StaggerItem key={m.slug} className="h-full">
                <ReleaseCard release={m} tone={video ? "light" : "dark"} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>
    </>
  );
}
