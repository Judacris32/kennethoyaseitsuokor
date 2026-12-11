import { cn } from "@/lib/motion";

export function SpotifyEmbed({
  kind,
  id,
  title,
  className,
  tall,
}: {
  kind: "album" | "track" | "artist";
  id: string;
  title: string;
  className?: string;
  tall?: boolean;
}) {
  const height = tall ? 452 : 152;
  return (
    <div
      className={cn("overflow-hidden rounded-3xl bg-ink/80 ring-1 ring-inset ring-cream/10", className)}
      style={{ height }}
    >
      <iframe
        title={`Listen to ${title} on Spotify`}
        src={`https://open.spotify.com/embed/${kind}/${id}?utm_source=generator&theme=0`}
        width="100%"
        height={height}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block border-0"
      />
    </div>
  );
}
