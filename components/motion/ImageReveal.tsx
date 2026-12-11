"use client";
import Image, { type StaticImageData } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { EASE, cn } from "@/lib/motion";

/** Clip-path wipe + settle from zoom. Clip lives on an inner layer so the
 *  outer box always registers as in view. */
export function ImageReveal({
  src,
  alt,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  imgClassName,
  from = "bottom",
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
  from?: "bottom" | "left";
}) {
  const reduce = useReducedMotion();
  const start = from === "left" ? "inset(0 100% 0 0)" : "inset(100% 0 0 0)";
  return (
    <motion.div
      className={cn("relative overflow-hidden bg-cobalt-deep", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      <motion.div
        className="reveal-layer absolute inset-0"
        variants={{
          hidden: reduce ? {} : { clipPath: start },
          show: { clipPath: "inset(0 0 0 0)", transition: { duration: 1.1, ease: EASE } },
        }}
      >
        <motion.div
          className="reveal-layer absolute inset-0"
          variants={{
            hidden: reduce ? {} : { scale: 1.18 },
            show: { scale: 1, transition: { duration: 1.6, ease: EASE } },
          }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            placeholder="blur"
            priority={priority}
            className={cn("object-cover", imgClassName)}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
