"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Video } from "@/content/videos";
import { Icon } from "@/components/ui/Icon";
import { EASE, cn } from "@/lib/motion";

/** Lightweight YouTube: shows a poster until clicked, then opens a modal player. */
export function VideoCard({ video, featured, className }: { video: Video; featured?: boolean; className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "group relative block w-full overflow-hidden rounded-3xl bg-cobalt-deep text-left shadow-card ring-1 ring-inset ring-cream/10",
          className
        )}
        aria-label={`Play ${video.title} by ${video.artist}`}
      >
        <span className={cn("relative block w-full", featured ? "aspect-[16/9]" : "aspect-video")}>
          <Image
            src={video.poster}
            alt=""
            fill
            sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
            placeholder="blur"
            className="object-cover transition-transform duration-[1.2s] ease-smooth group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
          <span
            className={cn(
              "absolute grid place-items-center rounded-full bg-marigold text-ink shadow-glow transition-transform duration-500 ease-smooth group-hover:scale-110",
              featured ? "left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2" : "right-4 top-4 h-12 w-12"
            )}
          >
            <Icon name="play" className={featured ? "ml-1 h-8 w-8" : "ml-0.5 h-5 w-5"} />
          </span>
          <span className="absolute left-4 top-4 rounded-full bg-ink/60 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">
            {video.kind}
          </span>
        </span>
        <span className={cn("absolute inset-x-0 bottom-0 block p-5 text-cream", featured && "sm:p-8")}>
          <span className={cn("block font-display font-bold leading-tight", featured ? "text-3xl sm:text-4xl" : "text-xl")}>
            {video.title}
          </span>
          <span className="mt-1 block text-sm text-cream/75">
            {video.artist} · {video.date}
          </span>
        </span>
      </button>
      <VideoModal video={open ? video : null} onClose={() => setOpen(false)} />
    </>
  );
}

export function VideoModal({ video, onClose }: { video: Video | null; onClose: () => void }) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-ink/90 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${video.title} video`}
        >
          <motion.div
            className="relative w-full max-w-5xl"
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 text-cream">
              <p className="font-display text-lg font-bold">
                {video.title} <span className="font-sans text-sm font-medium text-cream/60">· {video.artist}</span>
              </p>
              <button
                type="button"
                onClick={onClose}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream text-ink transition-colors hover:bg-marigold"
                aria-label="Close video"
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-lift">
              <iframe
                className="h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
                title={`${video.title} by ${video.artist}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
