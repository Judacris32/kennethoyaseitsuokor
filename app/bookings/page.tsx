import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";
import { heroes } from "@/content/images";
import { site, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Bookings",
  description: "Book Ojujucalaba for shows, festivals, features and brand work. Email the team with your event details.",
};

const checklist = [
  { title: "The event", text: "Name, type of event and who it's for." },
  { title: "Date & city", text: "When and where, plus the venue if it's confirmed." },
  { title: "Set or feature", text: "Live performance, guest appearance, studio feature or brand work." },
  { title: "Set length", text: "How long you'd like him on stage." },
  { title: "Budget", text: "A range is fine. It helps the team reply faster." },
  { title: "Your contact", text: "Name, role and the best number to reach you." },
];

const kinds = [
  { icon: "mic" as IconName, title: "Live shows", text: "Concerts, festivals, campus shows and club nights." },
  { icon: "play" as IconName, title: "Features", text: "Guest verses and joint singles with other artists." },
  { icon: "calendar" as IconName, title: "Private events", text: "Launches, parties and invite-only nights." },
  { icon: "news" as IconName, title: "Press", text: "Interviews, features and media requests." },
];


export default function BookingsPage() {
  const subject = encodeURIComponent("Booking enquiry: Ojujucalaba");
  return (
    <>
      <PageHero
        image={heroes.backstage}
        alt="A backstage corridor with flight cases and a microphone, stage lights glowing through the far door"
        kicker="Bookings"
        title="Let’s make it *happen*"
        intro="Shows, features, private events and press. Email is the quickest way to reach the team."
        crumbs={[{ label: "Home", href: "/" }, { label: "Bookings" }]}
      />

      <Section tone="cream">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-ink/60">Email the team</p>
            </Reveal>
            <Reveal delay={0.1}>
              <a
                href={`mailto:${site.email}?subject=${subject}`}
                className="mt-5 block break-all font-display text-[clamp(1.9rem,6vw,4.6rem)] font-extrabold leading-none transition-colors duration-500 hover:text-cobalt"
              >
                {site.email}
              </a>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <Magnetic>
                  <Button href={`mailto:${site.email}?subject=${subject}`} variant="ink" size="lg" icon="mail">
                    Write an email
                  </Button>
                </Magnetic>
                <CopyEmail tone="light" className="py-3.5" />
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {kinds.map((k) => (
              <StaggerItem key={k.title} className="h-full">
                <div className="flex h-full flex-col rounded-3xl bg-white p-6 shadow-card">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-marigold text-ink">
                    <Icon name={k.icon} />
                  </span>
                  <p className="mt-5 font-display text-xl font-bold">{k.title}</p>
                  <p className="mt-2 leading-relaxed text-ink/70">{k.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="cobalt">
        <Container>
          <SectionHeading
            kicker="Before you write"
            title="What to *include*"
            intro="Put these in your first email and you'll save a few rounds of back and forth."
          />
          <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {checklist.map((c, i) => (
              <StaggerItem key={c.title} className="h-full">
                <div className="flex h-full gap-4 rounded-3xl bg-ink/35 p-6 ring-1 ring-inset ring-cream/10">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-marigold font-display font-bold text-ink">
                    <Icon name="check" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold">{c.title}</p>
                    <p className="mt-1 leading-relaxed text-cream/70">{c.text}</p>
                  </div>
                  <span className="sr-only">Item {i + 1}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </Container>
      </Section>

      <Section tone="marigold" deco="waves" tight>
        <Container className="text-center">
          <SectionHeading kicker="Elsewhere" title="Say hi on *socials*" />
          <Reveal delay={0.15}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {socials.map((s) => (
                <Button key={s.label} href={s.href} variant="ink" icon={s.brand}>
                  {s.label} {s.handle && <span className="ml-1 font-medium opacity-60">{s.handle}</span>}
                </Button>
              ))}
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
