import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { LightboxGrid } from "@/components/media/Lightbox";
import { Timeline } from "@/components/sections/Timeline";
import { heroes, photos, gallery } from "@/content/images";
import { genres, themes } from "@/content/site";
import { milestones, nextUp, story } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "The story of Ojujucalaba (Kenneth Oyase Itsuokor): Nigerian Afro-fusion singer and songwriter, from his 2021 debut EP to his 2026 album and a Galaxy Music Award.",
};

const genreTones = ["bg-ink text-cream", "bg-cobalt text-cream", "bg-cream text-ink", "bg-electric text-cream", "bg-ink text-cream"];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={heroes.raffia}
        alt="Golden raffia strands caught in motion beneath a cowrie-beaded band"
        kicker="About"
        title="The man behind the *mask*"
        intro="Kenneth Oyase Itsuokor makes Afro-fusion that won't sit still. This is how Ojujucalaba came to be."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        objectPosition="25% center"
        overlay={0.55}
      />

      {/* Story */}
      <Section tone="cream">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading align="left" kicker="His story" title="Born to *blend*" className="max-w-none" />
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80">
                {story.map((p, i) => (
                  <Reveal key={i} delay={0.05 * i}>
                    <p>{p}</p>
                  </Reveal>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5">
              <ImageReveal
                src={photos.goldChair}
                alt="Ojujucalaba seated on a cane chair against a marigold backdrop"
                className="aspect-[3/4] rounded-4xl shadow-lift"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* The name */}
      <Section tone="ink" deco="rays">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <LogoMark className="mx-auto h-48 origin-top animate-sway text-marigold sm:h-60" title="Ojujucalaba raffia masquerade mark" />
            </Reveal>
            <SectionHeading kicker="Why the name" title="Ghost. Deity. *Masquerade.*" className="mt-10" />
            <Reveal delay={0.15}>
              <p className="mt-6 text-lg leading-relaxed text-cream/80">
                He describes Ojujucalaba as an African and Nigerian interpretation of a ghost, a deity and a masquerade.
                In Nigerian tradition the masquerade arrives covered from head to toe, in cloth and raffia, so you meet
                the spirit and not the person. You&apos;ll notice it in his photos too: shades on, face turned down or
                hidden, letting the music do the talking.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <p className="mt-5 text-cream/60">
                The mark you see across this site is drawn from that idea: a raffia masquerade whose strands end in a
                sound meter.
              </p>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The sound */}
      <Section tone="marigold" deco="waves">
        <Container>
          <SectionHeading
            kicker="The sound"
            title="Five styles, *one voice*"
            intro="On paper it’s Afro-fusion. In practice it means he can move from a trap record to an Amapiano groove without losing himself."
          />
          <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {genres.map((g, i) => (
              <StaggerItem key={g.name} className="h-full">
                <div className={`flex h-full flex-col rounded-3xl p-6 shadow-card ${genreTones[i]}`}>
                  <span aria-hidden className="flex h-8 items-end gap-1">
                    {[0, 1, 2, 3].map((b) => (
                      <span
                        key={b}
                        className="w-1.5 origin-bottom animate-eq rounded-full bg-marigold"
                        style={{ height: `${40 + ((b * 23 + i * 17) % 60)}%`, animationDelay: `${(b + i) * 0.13}s` }}
                      />
                    ))}
                  </span>
                  <p className="mt-6 font-display text-xl font-bold">{g.name}</p>
                  <p className="mt-2 text-sm leading-relaxed opacity-75">{g.note}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Reveal delay={0.2}>
            <div className="mt-12 text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em]">What he writes about</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-2">
                {themes.map((t) => (
                  <li key={t} className="rounded-full bg-ink px-5 py-2.5 font-semibold text-cream">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Timeline */}
      <Section tone="cobalt">
        <Container>
          <SectionHeading kicker="The journey" title="How it's *gone* so far" className="mb-16" />
          <Timeline items={milestones} closing={nextUp} />
          <Reveal className="mt-12 flex justify-center">
            <Button href="/music/movie-part-1-and-2">Hear the new single</Button>
          </Reveal>
        </Container>
      </Section>

      {/* Photos */}
      <Section tone="cream">
        <Container>
          <SectionHeading kicker="Photos" title="In *frame*" intro="Tap any photo to see it full size." />
          <Reveal className="mt-12">
            <LightboxGrid items={gallery} className="grid grid-cols-2 gap-4 lg:grid-cols-4" />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
