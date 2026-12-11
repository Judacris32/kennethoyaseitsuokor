"use client";
import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { EASE, cn } from "@/lib/motion";

export type LightboxItem = { src: StaticImageData; alt: string; caption?: string };

/** Grid of images that open in a lightbox. Arrow keys + Esc supported. */
export function LightboxGrid({
  items,
  className,
  itemClassName,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 25vw, 50vw",
}: {
  items: LightboxItem[];
  className?: string;
  itemClassName?: string;
  aspect?: string;
  sizes?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);
  const go = useCallback(
    (d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [index, close, go]);

  return (
    <>
      <div className={className}>
        {items.map((it, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            className={cn("group relative block w-full overflow-hidden rounded-3xl bg-cobalt-deep", aspect, itemClassName)}
            aria-label={`Open image: ${it.alt}`}
          >
            <Image
              src={it.src}
              alt={it.alt}
              fill
              sizes={sizes}
              placeholder="blur"
              className="object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
            />
            <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <Icon name="arrow" className="h-4 w-4" />
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {index !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
            onClick={close}
          >
            <div className="flex items-center justify-between p-4 text-cream sm:p-6">
              <p className="text-sm text-cream/70">
                {index + 1} / {items.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center rounded-full bg-cream text-ink hover:bg-marigold"
                aria-label="Close"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="absolute inset-4 sm:inset-x-24 sm:inset-y-2"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  <Image src={items[index].src} alt={items[index].alt} fill sizes="100vw" className="object-contain" />
                </motion.div>
              </AnimatePresence>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => go(-1)}
                    className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/25 hover:bg-cream hover:text-ink sm:left-6"
                    aria-label="Previous image"
                  >
                    <Icon name="left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream ring-1 ring-cream/25 hover:bg-cream hover:text-ink sm:right-6"
                    aria-label="Next image"
                  >
                    <Icon name="right" />
                  </button>
                </>
              )}
            </div>
            {items[index].caption && (
              <p className="p-4 text-center text-sm text-cream/75 sm:p-6" onClick={(e) => e.stopPropagation()}>
                {items[index].caption}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
