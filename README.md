# Ojujucalaba: official artist website

Portfolio and EPK site for **Ojujucalaba** (Kenneth Oyase Itsuokor), Afro-fusion singer, songwriter and recording artist. Built by JayDev Stack.

## Stack

- Next.js 14 (App Router) + TypeScript, fully static
- Tailwind CSS (design tokens in `tailwind.config.ts`)
- Framer Motion for all animation
- `next/image` with blur placeholders, AVIF/WebP
- Self-hosted fonts via Fontsource: Bricolage Grotesque (display), Manrope (body), Instrument Serif italic (accent words)
- No backend. Bookings are email-first (big email, copy button, mailto)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Deploy: push to GitHub and import the repo in Vercel. No environment variables needed.

## Pages

| Route | What's on it |
|---|---|
| `/` | Photo slideshow hero, new album + latest single, artist intro, Spotify numbers, GMA award, release picks, videos, collaborators marquee, recent shows, press |
| `/music` | Album with player, all singles, the 2021 EP, guest features, platforms |
| `/music/[slug]` | One page per release (10): cover, story, facts, tracklist, credits, Spotify player, video, more releases |
| `/videos` | Newest video featured, all videos, link to channel |
| `/about` | Story, meaning of the name, the sound, scroll-drawn timeline 2021–2026, photo gallery |
| `/press` | Coverage cards (linked to sources), award spotlight, quick facts for writers, press photos, Spotify recap |
| `/live` | Recent shows with flyers, booking call to action |
| `/bookings` | Email-first booking page with a "what to include" checklist |
| 404 | Empty-stage page |

## Structure

```
app/                 routes, layout, page transition (template.tsx), sitemap, robots, icon
components/layout    Header (island navbar + mobile menu), Footer, CtaBanner
components/ui        Container, Section, Button, SectionHeading/Kicker, PageHero, Logo, Icon, CopyEmail, LocalTime
components/motion    Reveal/Stagger, SplitWords, ImageReveal, CountUp, Marquee, Magnetic
components/media     SpotifyEmbed, VideoCard + modal, LightboxGrid, ReleaseCard/Cover
components/sections  HomeHero, Timeline, Shared (stats, award, press, shows, marquee)
content/             ALL copy and data: site, releases, videos, press, shows, about, images
assets/images        optimised photos, covers, hero images, flyers, video stills
lib/logo-path.ts     traced SVG of the raffia masquerade logo
public/              logo SVGs (cream, marigold, ink) and og.jpg share image
```

To edit text, links or add a release, change the files in `content/` only.

## Brand

| Colour | Hex | Use |
|---|---|---|
| Marigold | `#F2A900` | Primary, buttons, accents |
| Cobalt Night | `#0B2A4A` | Dark sections, hero base |
| Electric Blue | `#1E5BD6` | Gradients, highlights |
| Ink | `#0B0B0B` | Dark sections, footer |
| Cream | `#F4EEDF` | Light sections, text on dark |

Accent words in headings are wrapped in `*asterisks*` in the content and pick their style automatically: gold gradient on dark, highlighter on light, cobalt on marigold.

## Images

- Artist photos, cover art, flyers and video stills were supplied by the client.
- Inner-page hero images (studio, raffia, press desk, crowd, film table, backstage, spotlight stage, light trails) were generated for this site. Small areas of made-up text in three of them were blurred.
- Every image is imported in `content/images.ts`, so swapping one is a one-line change.

## Scope

Music and videos from **2021 to date** only, as agreed. Nothing earlier is listed.

## Before launch

Placeholders show on the site in `[BRACKETS]` until they are filled in.

- [ ] **Booking email:** `content/site.ts` → `email` (shows in the navbar menu, footer, CTA banner, bookings page)
- [ ] **Domain:** `content/site.ts` → `url` (used for SEO, sitemap and share links)
- [ ] **Other socials:** Audiomack, Apple Music, TikTok, X links in `content/site.ts` (commented out until supplied)
- [ ] **Movie, Part 1 & 2:** release year (shows as "Latest release" for now)
- [ ] **In The Evening EP (2021):** cover art and Spotify link (a typographic cover shows for now)
- [ ] **Baba Talk** (Nathan Rexx) and **Alpha** (Pretty Prince): links and years in `content/releases.ts` → `features`
- [ ] **Two YouTube links still need titles:** `Io62TaVHOxU` and `5dgU2xHKwNg`. Add them to `content/videos.ts` once confirmed. Rollercoaster, Love Is Blind and With You videos can be added the same way.
- [ ] **Spotify recap card:** confirm which year it is from
- [ ] **Shows:** year for The After Party and the Dr. Orlando Owoh Music Festival, and The After Party venue (`content/shows.ts`)
- [ ] **Photographer credit** for the press photos
- [ ] **Davido stage clip:** add to the Live page only once the event and date are confirmed
- [ ] **Home city** for the footer clock (set to Lagos)
- [ ] **More press:** add new articles at the top of `content/press.ts`
