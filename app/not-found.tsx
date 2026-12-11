import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { heroes } from "@/content/images";

export default function NotFound() {
  return (
    <section className="tone-dark relative isolate flex min-h-[100svh] items-center overflow-hidden bg-cobalt-deep text-cream">
      <Image src={heroes.spotlight} alt="An empty stage with a single spotlight on a microphone stand" fill priority placeholder="blur" sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(7,12,20,0.35),rgba(7,12,20,0.85))]" />
      <Container className="py-32 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-marigold">Page not found</p>
        <h1 className="mt-6 font-display text-display-lg font-extrabold">
          The stage is <span className="accent accent-gold">empty</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg text-cream/80">
          This page has left the building. Head back home, or go straight to the music.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg">
            Back home
          </Button>
          <Button href="/music" variant="ghost-light" size="lg">
            Play the music
          </Button>
        </div>
      </Container>
    </section>
  );
}
