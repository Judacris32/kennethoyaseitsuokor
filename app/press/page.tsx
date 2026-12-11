import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { AwardSpotlight, PressCards } from "@/components/sections/Shared";
import { LightboxGrid } from "@/components/media/Lightbox";
import { heroes, flyers, gallery } from "@/content/images";
import { award, quickFacts } from "@/content/press";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Press & Recognition",
  description:
    "Press coverage and awards for Ojujucalaba, including Best New Afro-Fusion Artist at the 2025 Galaxy Music Awards and features in NotJustOk and Independent Newspaper.",
};

export default function PressPage() {
  return (
    <>
      <PageHero
        image={heroes.press}
        alt="Newspapers on a desk beside a golden music award under lamp light"
        kicker="Press & recognition"
        title="In the *headlines*"
        intro="Awards, features and coverage, each linked straight to the original source."
        crumbs={[{ label: "Home", href: "/" }, { label: "Press" }]}
      />

      <Section tone="cream">
        <Container>
          <SectionHeading
            kicker="Coverage"
            title="Read it at the *source*"
            intro="Every card opens the original article or page, so you can check the details for yourself."
          />
          <div className="mt-14">
            <PressCards />
          </div>
        </Container>
      </Section>

      <AwardSpotlight showLink={false} />

      <Section tone="sand">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading align="left" kicker="For writers" title="Quick *facts*" className="max-w-none" intro="Everything you need to get the details right in a story or introduction." />
              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={`mailto:${site.email}?subject=Press%20enquiry`} variant="ink" icon="mail">
                    Press enquiries
                  </Button>
                  <Button href={award.source} variant="ghost-dark" icon="external">
                    GMA 2025 winners
                  </Button>
                </div>
              </Reveal>
            </div>
            <Reveal className="lg:col-span-7" delay={0.1}>
              <dl className="overflow-hidden rounded-4xl bg-white shadow-card">
                {quickFacts.map((f, i) => (
                  <div key={f.label} className={`grid gap-1 px-6 py-4 sm:grid-cols-3 sm:gap-4 sm:px-8 ${i % 2 ? "bg-cream/60" : ""}`}>
                    <dt className="text-sm font-bold uppercase tracking-[0.14em] text-ink/50">{f.label}</dt>
                    <dd className="font-semibold sm:col-span-2">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="cobalt">
        <Container>
          <SectionHeading
            kicker="Press photos"
            title="Pictures to *use*"
            intro="Official portraits for features and announcements. Please credit the photographer."
          />
          <Reveal className="mt-12">
            <LightboxGrid items={gallery} className="grid grid-cols-2 gap-4 lg:grid-cols-4" />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mx-auto mt-14 grid max-w-4xl items-center gap-8 rounded-4xl bg-ink/40 p-6 ring-1 ring-inset ring-cream/10 sm:grid-cols-5 sm:p-8">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl sm:col-span-2">
                <Image src={flyers.spotifyRecap} alt="Ojujucalaba Spotify recap card: 31.2K listeners, 186K streams, 152 countries" fill sizes="320px" placeholder="blur" className="object-cover" />
              </div>
              <div className="sm:col-span-3">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-marigold">
                  <Icon name="spotify" className="h-4 w-4" /> Spotify recap
                </p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight">Heard in 152 countries</p>
                <p className="mt-3 leading-relaxed text-cream/75">
                  31.2K listeners, 186K streams and 6.1K hours of listening, according to his Spotify recap. Proof the
                  sound is travelling well beyond Nigeria.
                </p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
