"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { heroes } from "@/content/images";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Kicker } from "@/components/ui/SectionHeading";
import { SplitWords } from "@/components/motion/SplitWords";
import { Reveal } from "@/components/motion/Reveal";
import { Magnetic } from "@/components/motion/Magnetic";

export function CtaBanner() {
  const pathname = usePathname();
  if (pathname.startsWith("/bookings")) return null;
  return (
    <div className="bg-ink pb-4 pt-16 sm:pt-24">
      <Container>
        <div className="tone-dark relative isolate overflow-hidden rounded-4xl bg-cobalt-deep px-6 py-16 text-center text-cream sm:rounded-5xl sm:px-12 sm:py-24">
          <Image src={heroes.trails} alt="" fill sizes="(min-width: 1280px) 1280px, 100vw" placeholder="blur" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(7,12,20,0.55),rgba(7,12,20,0.82))]" />
          <Reveal>
            <Kicker className="text-marigold opacity-100">Bookings & features</Kicker>
          </Reveal>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-display-md font-bold text-balance">
            <SplitWords text="Bring Ojuju to your *stage*" accentClass="accent-gold" />
          </h2>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-5 max-w-xl text-lg text-cream/80">
              Shows, festivals, features and brand work. Send the details and the team will get back to you.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <Button href="/bookings" size="lg">
                  Start a booking
                </Button>
              </Magnetic>
              <Button href={`mailto:${site.email}`} variant="ghost-light" icon="mail">
                Email the team
              </Button>
              <CopyEmail />
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
