import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { VideoCard } from "@/components/media/VideoPlayer";
import { BrandBadge } from "@/components/ui/BrandBadge";
import { heroes } from "@/content/images";
import { videos, YOUTUBE_CHANNEL } from "@/content/videos";

export const metadata: Metadata = {
  title: "Videos",
  description: "Official music videos and visualisers by Ojujucalaba, including Apology, LONDON, How Far? and 12 O'Clock.",
};

export default function VideosPage() {
  const [featured, ...rest] = videos;

  return (
    <>
      <PageHero
        image={heroes.film}
        alt="Film negatives and a loupe on a glowing light table"
        kicker="Videos"
        title="Hit *play*"
        intro="Official videos, visualisers and collaborations, straight from his YouTube channel."
        crumbs={[{ label: "Home", href: "/" }, { label: "Videos" }]}
        overlay={0.7}
      >
        <a
          href={YOUTUBE_CHANNEL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 rounded-full bg-cream py-1.5 pl-5 pr-1.5 font-semibold text-ink transition-colors duration-500 hover:bg-marigold"
        >
          Subscribe on YouTube <BrandBadge brand="youtube" />
        </a>
      </PageHero>

      <Section tone="ink" deco="rays">
        <Container>
          <SectionHeading kicker="Newest" title="Just *landed*" intro={`${featured.title}, ${featured.artist}. ${featured.kind}, ${featured.date}.`} />
          <Reveal className="mx-auto mt-12 max-w-5xl">
            <VideoCard video={featured} featured />
          </Reveal>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <SectionHeading
            kicker="All videos"
            title="From the *channel*"
            intro="Newest first, going back to the Go Low visualiser with Sheye Banks in 2022."
          />
          <StaggerGroup className="mt-12 flex flex-wrap justify-center gap-5">
            {rest.map((v) => (
              <StaggerItem key={v.id} className="w-full sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.84rem)]">
                <VideoCard video={v} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="marigold" deco="waves" tight>
        <Container className="text-center">
          <SectionHeading
            kicker="On YouTube"
            title="There’s *more* on the channel"
            intro="Lyric videos, live moments and the early work. Subscribe so you catch the next one first."
          />
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <Button href={YOUTUBE_CHANNEL} variant="ink" icon="youtube" size="lg">
              Visit the channel
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
