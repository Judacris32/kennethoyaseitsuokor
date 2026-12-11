"use client";
import { motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";

/**
 * Words slide up from behind a mask. Wrap the accent word in *asterisks*
 * to render it in italic serif with the given accent style.
 */
export function SplitWords({
  text,
  accentClass = "accent-gold",
  delay = 0,
  immediate = false,
}: {
  text: string;
  accentClass?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  let inAccent = false;
  return (
    <span className="inline">
      {words.map((raw, i) => {
        let w = raw;
        let accent = inAccent;
        if (w.startsWith("*")) {
          accent = true;
          inAccent = true;
          w = w.slice(1);
        }
        if (w.endsWith("*")) {
          inAccent = false;
          w = w.slice(0, -1);
        }
        const anim = immediate
          ? { animate: { y: "0%" } }
          : { whileInView: { y: "0%" }, viewport: { once: true } };
        return (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span
              className={`split-word inline-block ${accent ? `accent ${accentClass}` : ""}`}
              initial={reduce ? false : { y: "110%" }}
              {...anim}
              transition={{ duration: 0.9, ease: EASE, delay: delay + i * 0.06 }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 && " "}
          </span>
        );
      })}
    </span>
  );
}
