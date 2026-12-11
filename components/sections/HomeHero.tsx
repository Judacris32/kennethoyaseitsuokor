"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { photos } from "@/content/images";
import { ARTIST_SPOTIFY } from "@/content/releases";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Magnetic } from "@/components/motion/Magnetic";
import { EASE } from "@/lib/motion";

const slides = [
  { src: photos.goldChair, pos: "50% 30%", alt: "Ojujucalaba seated on a cane chair against a marigold backdrop" },
  { src: photos.bluePortrait, pos: "50% 22%", alt: "Ojujucalaba lit in deep blue, head lowered" },
  { src: photos.goldMotion, pos: "50% 35%", alt: "Ojujucalaba caught in motion blur against gold" },
  { src: photos.creamCap, pos: "50% 30%", alt: "Ojujucalaba in a green cap, hands over his face" },
];

const DURATION = 6500;

export function HomeHero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], ["0%", reduce ? "0%" : "16%"]);
  const fade = useTransform(scrollY, [0, 500], [1, 0.2]);

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % slides.length), DURATION);
    return () => clearInterval(id);
  }, [reduce]);

  const name = "OJUJUCALABA";

  return (
    <section className="tone-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-cobalt-deep text-cream">
      <motion.div className="absolute inset-0 -z-20" style={{ y }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.12 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.4, ease: "easeInOut" }, scale: { duration: DURATION / 1000 + 1.5, ease: "linear" } }}
          >
            <Image
              src={slides[i].src}
              alt={slides[i].alt}
              fill
              priority={i === 0}
              placeholder="blur"
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: slides[i].pos }}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(7,12,20,0.45)_0%,rgba(7,12,20,0.66)_55%,rgba(7,12,20,0.9)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-ink to-transparent" />

      <motion.div style={{ opacity: fade }} className="w-full pb-28 pt-32">
        <Container className="text-center">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
            className="text-[0.8rem] font-bold uppercase tracking-[0.3em] text-marigold"
          >
            Afro-fusion singer &amp; songwriter
          </motion.p>

          <h1 className="relative mt-6 font-display text-display-xl font-extrabold">
            <span className="sr-only">Ojujucalaba</span>
            {/* Ghost trail: a blurred echo of the name drifts behind it */}
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 flex select-none justify-center text-marigold/40 blur-md"
              initial={{ x: 0, opacity: 0 }}
              animate={reduce ? { opacity: 0.6 } : { x: [0, -18, 10, 0], opacity: [0, 0.7, 0.5, 0.6] }}
              transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, repeatType: "mirror", delay: 1.4 }}
            >
              {name}
            </motion.span>
            <span aria-hidden className="relative flex flex-wrap justify-center">
              {name.split("").map((ch, k) => (
                <span key={k} className="inline-block overflow-hidden pb-[0.08em]">
                  <motion.span
                    className="split-word inline-block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 1, ease: EASE, delay: 0.5 + k * 0.045 }}
                  >
                    {ch}
                  </motion.span>
                </span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.1 }}
            className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-ink/45 px-4 py-2 text-sm font-semibold ring-1 ring-inset ring-marigold/50 backdrop-blur">
              <Icon name="trophy" className="h-4 w-4 text-marigold" />
              Best New Afro-Fusion Artist · Galaxy Music Awards 2025
            </span>
            <p className="text-lg leading-relaxed text-cream/85 sm:text-xl">
              Afrobeats, hip-hop, melodic trap and Amapiano, pulled into <span className="accent accent-gold text-2xl sm:text-[1.7rem]">one sound</span> that is
              all his own.
            </p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
            className="mt-10 flex flex-wrap justify-center gap-3"
          >
            <Magnetic>
              <Button href={ARTIST_SPOTIFY} size="lg" icon="spotify">
                Listen on Spotify
              </Button>
            </Magnetic>
            <Button href="/videos" variant="ghost-light" size="lg" icon="play">
              Watch the videos
            </Button>
          </motion.div>
        </Container>
      </motion.div>

      {/* Slide progress */}
      <div className="absolute inset-x-0 bottom-8 flex justify-center gap-2" role="tablist" aria-label="Hero photos">
        {slides.map((s, k) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={k === i}
            aria-label={`Show photo ${k + 1}`}
            onClick={() => setI(k)}
            className="relative h-1.5 w-10 overflow-hidden rounded-full bg-cream/25"
          >
            {k === i && (
              <motion.span
                key={`bar-${i}`}
                className="absolute inset-y-0 left-0 bg-marigold"
                initial={{ width: reduce ? "100%" : "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: reduce ? 0 : DURATION / 1000, ease: "linear" }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
