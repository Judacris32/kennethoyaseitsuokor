"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { EASE, cn } from "@/lib/motion";

export type Milestone = { when: string; title: string; text: string; highlight?: boolean };

/** A spine that draws itself as you scroll, with cards alternating either side. */
export function Timeline({ items, closing }: { items: Milestone[]; closing?: { title: string; text: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <div ref={ref} className="relative mx-auto max-w-5xl">
      <div aria-hidden className="absolute bottom-0 left-5 top-0 w-[3px] rounded-full bg-cream/10 md:left-1/2 md:-translate-x-1/2" />
      <motion.div
        aria-hidden
        className="absolute bottom-0 left-5 top-0 w-[3px] origin-top rounded-full bg-gradient-to-b from-marigold via-marigold to-electric-soft md:left-1/2 md:-translate-x-1/2"
        style={{ scaleY: reduce ? 1 : scaleY }}
      />
      <ol className="space-y-8 md:space-y-4">
        {items.map((m, i) => {
          const left = i % 2 === 0;
          return (
            <li key={m.title + m.when} className="relative grid md:grid-cols-2 md:gap-16">
              <span
                aria-hidden
                className={cn(
                  "absolute left-5 top-7 z-10 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-cobalt md:left-1/2",
                  m.highlight ? "bg-marigold" : "bg-cream"
                )}
              />
              <motion.div
                className={cn("pl-12 md:pl-0", left ? "md:col-start-1 md:text-right" : "md:col-start-2")}
                initial={reduce ? false : { opacity: 0, x: left ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -12% 0px" }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <div
                  className={cn(
                    "inline-block w-full rounded-3xl p-6 text-left ring-1 ring-inset",
                    m.highlight ? "bg-marigold text-ink ring-marigold" : "bg-cream/[0.06] text-cream ring-cream/10",
                    left && "md:text-right"
                  )}
                >
                  <p className={cn("text-xs font-bold uppercase tracking-[0.2em]", m.highlight ? "text-cobalt" : "text-marigold")}>{m.when}</p>
                  <p className="mt-2 font-display text-xl font-bold leading-tight">{m.title}</p>
                  <p className={cn("mt-2 leading-relaxed", m.highlight ? "text-ink/80" : "text-cream/70")}>{m.text}</p>
                </div>
              </motion.div>
            </li>
          );
        })}
      </ol>
      {closing && (
        <motion.div
          className="relative mt-12 pl-12 md:pl-0 md:text-center"
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <span aria-hidden className="absolute left-5 top-0 h-6 w-6 -translate-x-1/2 rounded-full bg-marigold shadow-glow md:left-1/2" />
          <div className="mx-auto mt-10 max-w-xl rounded-4xl bg-gradient-to-br from-electric to-cobalt-mid p-8 text-cream ring-1 ring-inset ring-cream/15">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-marigold">What&apos;s next</p>
            <p className="mt-2 font-display text-2xl font-bold">{closing.title}</p>
            <p className="mt-2 leading-relaxed text-cream/80">{closing.text}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
