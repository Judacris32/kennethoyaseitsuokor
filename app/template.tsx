"use client";
import { motion, useReducedMotion } from "framer-motion";
import { LogoMark } from "@/components/ui/Logo";
import { EASE } from "@/lib/motion";

/** Page transition: a cobalt curtain with the mark lifts off each new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <>
      {!reduce && (
        <motion.div
          aria-hidden
          className="page-curtain pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-cobalt-deep"
          initial={{ y: "0%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        >
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <LogoMark className="h-20 text-marigold" />
          </motion.div>
        </motion.div>
      )}
      {children}
    </>
  );
}
