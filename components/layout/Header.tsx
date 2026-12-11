"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { nav, socials } from "@/content/site";
import { LogoMark, Wordmark } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { SocialLink } from "@/components/ui/BrandBadge";
import { bookingMailto } from "@/lib/mail";
import { EmailText } from "@/components/ui/EmailText";
import { EASE, cn } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 240 && y > prev && !open);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Scroll progress line */}
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-electric via-marigold to-ember"
        style={{ scaleX: progress }}
      />

      <motion.header
        className="fixed inset-x-0 top-3 z-[60] px-3 sm:top-4 sm:px-6"
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={cn(
            "mx-auto flex max-w-site items-center justify-between gap-4 rounded-full py-2 pl-4 pr-2 transition-all duration-500 ease-smooth sm:pl-5",
            scrolled || open
              ? "bg-ink/85 shadow-island ring-1 ring-inset ring-cream/10 backdrop-blur-xl"
              : "bg-ink/20 ring-1 ring-inset ring-cream/15 backdrop-blur-md"
          )}
        >
          <Link href="/" className="group flex items-center gap-3 text-cream" aria-label="Ojujucalaba, home">
            <LogoMark className="h-9 text-marigold transition-transform duration-500 ease-smooth group-hover:-rotate-6" />
            <Wordmark className="text-[0.95rem] sm:text-base" />
          </Link>

          <nav aria-label="Main" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
            <ul className="relative flex items-center gap-1">
              {nav.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      onMouseEnter={() => setHovered(item.href)}
                      className={cn(
                        "relative z-10 flex items-center gap-2 rounded-full px-4 py-2 text-[0.92rem] font-semibold transition-colors duration-300",
                        hovered === item.href ? "text-ink" : active ? "text-cream" : "text-cream/75 hover:text-cream"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-marigold" aria-hidden />}
                      {item.label}
                    </Link>
                    {hovered === item.href && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-marigold"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/bookings"
              className="group hidden items-center gap-2 rounded-full bg-cream py-1.5 pl-5 pr-1.5 text-[0.92rem] font-bold text-ink transition-colors duration-500 ease-smooth hover:bg-marigold sm:inline-flex"
            >
              Book Ojuju
              <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-cream transition-colors duration-500 group-hover:bg-cobalt">
                <Icon name="arrow" className="h-4 w-4 transition-transform duration-500 ease-smooth group-hover:rotate-45" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="inline-flex items-center gap-2 rounded-full bg-marigold px-4 py-2.5 text-sm font-bold text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span className="relative block h-3 w-4" aria-hidden>
                <span className={cn("absolute left-0 h-[2px] w-4 bg-ink transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 h-[2px] w-4 bg-ink transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-2.5")} />
              </span>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[55] overflow-y-auto bg-cobalt-deep text-cream lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.4rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.4rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.4rem)" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div aria-hidden className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-electric/40 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-marigold/20 blur-3xl" />
            <div className="relative flex min-h-full flex-col px-6 pb-10 pt-28">
              <ul className="space-y-1">
                {[...nav, { label: "Bookings", href: "/bookings" }].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.2 + i * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "flex items-baseline justify-between border-b border-cream/10 py-3 font-display text-[2.6rem] font-bold leading-none",
                        isActive(item.href) ? "text-marigold" : "text-cream"
                      )}
                    >
                      {item.label}
                      <Icon name="arrow" className="h-6 w-6 opacity-50" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-auto pt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <a href={bookingMailto} className="block font-display text-xl font-semibold text-marigold">
                  <EmailText />
                </a>
                <div className="mt-5 flex flex-wrap gap-3">
                  {socials.map((s) => (
                    <SocialLink key={s.label} brand={s.brand} href={s.href} size="lg" />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
