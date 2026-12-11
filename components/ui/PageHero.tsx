"use client";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Container } from "./Container";
import { Kicker } from "./SectionHeading";
import { SplitWords } from "@/components/motion/SplitWords";
import { EASE } from "@/lib/motion";

type Crumb = { label: string; href?: string };

export function PageHero({
  image,
  alt,
  kicker,
  title,
  intro,
  crumbs,
  objectPosition = "center",
  overlay = 0.62,
  children,
}: {
  image: StaticImageData;
  alt: string;
  kicker: string;
  title: string;
  intro?: ReactNode;
  crumbs: Crumb[];
  objectPosition?: string;
  overlay?: number;
  children?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);

  return (
    <section ref={ref} className="tone-dark relative isolate flex min-h-[78svh] items-center overflow-hidden bg-cobalt-deep pb-20 pt-36 text-cream sm:min-h-[80vh]">
      <motion.div className="absolute inset-0 -z-20" style={{ y }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.4, ease: EASE }}
        >
          <Image
            src={image}
            alt={alt}
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition }}
          />
        </motion.div>
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(ellipse at center, rgba(7,27,49,${overlay - 0.12}) 0%, rgba(7,27,49,${overlay}) 55%, rgba(7,12,20,${Math.min(overlay + 0.25, 0.95)}) 100%)`,
        }}
      />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/70 to-transparent" />

      <Container className="text-center">
        <motion.nav
          aria-label="Breadcrumb"
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="mb-7 flex justify-center"
        >
          <ol className="inline-flex items-center gap-2 rounded-full bg-ink/35 px-4 py-1.5 text-sm text-cream/80 ring-1 ring-inset ring-cream/15 backdrop-blur">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-marigold">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-cream">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span className="text-cream/40">/</span>}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <Kicker className="text-marigold opacity-100">{kicker}</Kicker>
        </motion.div>

        <h1 className="mx-auto mt-6 max-w-5xl font-display text-display-lg font-bold text-balance">
          <SplitWords text={title} accentClass="accent-gold" delay={0.35} immediate />
        </h1>

        {intro && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
            className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-cream/85 text-pretty"
          >
            {intro}
          </motion.div>
        )}
        {children && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="mt-9 flex flex-wrap justify-center gap-3"
          >
            {children}
          </motion.div>
        )}
      </Container>
    </section>
  );
}
