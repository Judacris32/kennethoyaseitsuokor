import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { LightboxGrid } from "@/components/media/Lightbox";
import { heroes } from "@/content/images";
import { shows } from "@/content/shows";

export const metadata: Metadata = {
  title: "Live",
  description: "Ojujucalaba live: recent shows and festival appearances in Lagos, and how to book him for your stage.",
};

export default function LivePage() {
  return (
    <>
      <PageHero
        image={heroes.crowd}
        alt="A concert crowd holding up phone lights in front of a stage washed in blue and gold"
        kicker="Live"
        title="Catch him *live*"
        intro="Festivals, concert nights and invite-only parties. Here's where he's been on stage lately."
        crumbs={[{ label: "Home", href: "/" }, { label: "Live" }]}
        objectPosition="center 30%"
        overlay={0.55}
      >
        <a href="/bookings" className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-3 font-semibold text-ink transition-colors duration-500 hover:bg-cream">
          Book a show <Icon name="arrow" className="h-4 w-4" />
        </a>
      </PageHero>

      <Section tone="ink" deco="rays">
        <Container>
          <SectionHeading kicker="Recent shows" title="Where he’s *been*" />
          <StaggerGroup className="mx-auto mt-14 max-w-5xl space-y-5">
            {shows.map((s) => (
              <StaggerItem key={s.slug}>
                <article className="grid items-center gap-6 rounded-4xl bg-cream/[0.06] p-5 ring-1 ring-inset ring-cream/10 sm:grid-cols-[auto_1fr] sm:p-6 md:grid-cols-[auto_1fr_auto]">
                  <div className="flex items-center gap-5">
                    <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-marigold text-center text-ink">
                      <div>
                        <p className="font-display text-4xl font-extrabold leading-none">{s.day}</p>
                        <p className="text-sm font-bold uppercase tracking-[0.16em]">{s.month}</p>
                        {s.year && <p className="text-xs font-semibold opacity-70">{s.year}</p>}
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-marigold">{s.billing}</p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">{s.name}</h3>
                    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-cream/70">
                      <span className="inline-flex items-center gap-1.5">
                        <Icon name="pin" className="h-4 w-4" />
                        {s.venue.startsWith("[") ? s.city : `${s.venue}, ${s.city}`}
                      </span>
                      {s.time && (
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="clock" className="h-4 w-4" />
                          {s.time}
                        </span>
                      )}
                      <span>Presented by {s.presenter}</span>
                    </div>
                    {s.note && <p className="mt-3 text-cream/60">{s.note}</p>}
                  </div>
                  <span className="hidden rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-cream/70 md:inline-block">Past show</span>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="cream">
        <Container>
          <SectionHeading kicker="The flyers" title="On the *bill*" intro="The official posters from each show. Tap to view full size." />
          <Reveal className="mt-12">
            <LightboxGrid
              items={shows.map((s) => ({ src: s.flyer, alt: `${s.name} flyer`, caption: `${s.name} · ${s.presenter}` }))}
              className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3"
              sizes="(min-width: 640px) 33vw, 100vw"
            />
          </Reveal>
        </Container>
      </Section>

      <Section tone="marigold" deco="waves" tight>
        <Container className="text-center">
          <SectionHeading
            kicker="Next stage"
            title="Your event could be *next*"
            intro="Festivals, concerts, campus shows, club nights and private events. Tell the team what you're planning."
          />
          <Reveal delay={0.2} className="mt-10 flex justify-center">
            <Button href="/bookings" variant="ink" size="lg">
              Booking details
            </Button>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
