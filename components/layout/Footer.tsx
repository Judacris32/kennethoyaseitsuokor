import Link from "next/link";
import { nav, site, socials } from "@/content/site";
import { LogoMark } from "@/components/ui/Logo";
import { Container } from "@/components/ui/Container";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { BrandBadge, SocialLink } from "@/components/ui/BrandBadge";
import { bookingMailto } from "@/lib/mail";
import { EmailText } from "@/components/ui/EmailText";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="tone-dark relative isolate overflow-hidden bg-ink pb-8 pt-20 text-cream">
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-electric/20 blur-3xl" />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <LogoMark className="h-14 text-marigold" />
              <div>
                <p className="font-display text-2xl font-extrabold uppercase tracking-[0.08em]">Ojujucalaba</p>
                <p className="text-sm text-cream/60">{site.realName}</p>
              </div>
            </div>
            <p className="mt-6 max-w-md leading-relaxed text-cream/70">
              Afro-fusion singer, songwriter and recording artist. Winner of Best New Afro-Fusion Artist at the 2025
              Galaxy Music Awards.
            </p>
            <div className="mt-6 flex gap-2">
              {socials.map((s) => (
                <SocialLink key={s.label} brand={s.brand} href={s.href} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-[0.8fr_1fr_1.5fr] lg:col-span-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-marigold">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {nav.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href} className="text-cream/75 transition-colors hover:text-cream">
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-marigold">Listen</p>
              <ul className="mt-4 space-y-2.5">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2.5 text-cream/75 transition-colors hover:text-cream">
                      <BrandBadge brand={s.brand} className="h-6 w-6" iconClassName="h-3.5 w-3.5" />
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-marigold">Bookings</p>
              <a href={bookingMailto} className="mt-4 block font-display text-base font-semibold hover:text-marigold">
                <EmailText />
              </a>
              <CopyEmail className="mt-4" />
            </div>
          </div>
        </div>
      </Container>

      <Container>
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-sm text-cream/50 sm:flex-row">
          <p>© {year} Ojujucalaba. All rights reserved.</p>
          <p>
            Site by{" "}
            <a href="https://jaydevstack.com" target="_blank" rel="noreferrer" className="text-cream/70 hover:text-marigold">
              JayDev Stack
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
