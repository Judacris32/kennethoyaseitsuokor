import type { StaticImageData } from "next/image";
import { covers } from "./images";

export type Track = { title: string; length?: string; with?: string };

export type Release = {
  slug: string;
  title: string;
  type: "Album" | "EP" | "Single";
  /** Release year. null = not confirmed yet (shown as "Latest release"). */
  year: number | null;
  date?: string; // human readable full date where known
  cover?: StaticImageData; // missing = typographic cover
  with?: string; // collaborating artists
  length?: string;
  spotify?: { kind: "album" | "track"; id: string };
  youtubeId?: string; // official video / visualiser
  tracks?: Track[];
  credits?: string[];
  blurb: string;
  facts?: { label: string; value: string }[];
  accent: string; // section tone used on the release page
};

export const ARTIST_SPOTIFY = "https://open.spotify.com/artist/4OyiGdCFlI1DV0IE6VFRAO";

// Newest first. Covers 2021 to date.
export const releases: Release[] = [
  {
    slug: "movie-part-1-and-2",
    title: "Movie, Part 1 & 2",
    type: "Single",
    year: null,
    cover: covers.movie,
    length: "1:29",
    spotify: { kind: "track", id: "7h2g0UckPqklPGMBUQ6fZp" },
    blurb:
      "His newest drop. The artwork borrows the look of a hand-painted Nollywood movie poster: horned faces, holy figures and the Ojujucalaba name splashed across the top, like a film playing in his head.",
    accent: "#7C5CD6",
  },
  {
    slug: "no-be-ojuju-be-that",
    title: "NO BE OJUJU BE THAT?",
    type: "Album",
    year: 2026,
    date: "15 April 2026",
    cover: covers.album,
    length: "13 min 39 sec",
    spotify: { kind: "album", id: "0SCQHQTy5Ed93vThmtw76s" },
    tracks: [
      { title: "LONDON", length: "1:57" },
      { title: "MARY JANE", length: "1:45", with: "Jay Usargii" },
      { title: "WHERE THE MONEY DEY?", length: "2:20", with: "Luwa.Mp4" },
      { title: "CAPE TOWN LOVE", length: "2:16" },
      { title: "AZA", length: "1:33" },
      { title: "FAJI", length: "1:51" },
      { title: "WHINE AM WELL", length: "1:54" },
    ],
    credits: ["© 2026 Ojujucalaba", "℗ 2026 Ojujucalaba", "Distributed by Songdis"],
    blurb:
      "Seven songs, under fourteen minutes, no wasted bars. The album opens with LONDON, his most-played record, and brings in Jay Usargii and Luwa.Mp4 along the way. The title is pidgin for “Isn’t that Ojuju?”",
    facts: [
      { label: "Released", value: "15 April 2026" },
      { label: "Tracks", value: "7" },
      { label: "Running time", value: "13 min 39 sec" },
      { label: "Features", value: "Jay Usargii, Luwa.Mp4" },
    ],
    accent: "#F2A900",
  },
  {
    slug: "apology",
    title: "Apology",
    type: "Single",
    year: 2026,
    with: "Reechdee",
    cover: covers.apology,
    length: "2:56",
    spotify: { kind: "album", id: "47DhrU61RHE9t0hymwHa9t" },
    youtubeId: "Zld8QFgwjxE",
    blurb:
      "A joint single with Reechdee, backed by an official video that went up on his YouTube channel in August 2026.",
    accent: "#2FBF71",
  },
  {
    slug: "london",
    title: "LONDON",
    type: "Single",
    year: 2025,
    cover: covers.london,
    length: "1:57",
    spotify: { kind: "track", id: "44GUVyWRqN8mVzecd3Iuhe" },
    youtubeId: "EHxORMrvjrU",
    blurb:
      "His most-played song on Spotify, with more than 87,000 plays. It came out as a single in 2025, then returned as the opening track of NO BE OJUJU BE THAT? in 2026. The official video followed in March 2026.",
    facts: [
      { label: "Spotify plays", value: "87K+" },
      { label: "Video", value: "March 2026" },
    ],
    accent: "#1E5BD6",
  },
  {
    slug: "how-far",
    title: "How Far?",
    type: "Single",
    year: 2025,
    cover: covers.howFar,
    length: "2:01",
    spotify: { kind: "album", id: "0xKQLWlcUpQNwJICxHDyEe" },
    youtubeId: "Zx01iop3Ayw",
    credits: ["Written by Kenneth Oyase"],
    blurb:
      "Titled after the everyday pidgin greeting. The video went up in July 2025 and has passed 356,000 views, his biggest number on YouTube so far.",
    facts: [{ label: "YouTube views", value: "356K+" }],
    accent: "#C9C2B2",
  },
  {
    slug: "12-oclock",
    title: "12 O'Clock",
    type: "Single",
    year: 2025,
    cover: covers.twelve,
    length: "3:02",
    spotify: { kind: "track", id: "64M8StONAGffyFRREb7IDn" },
    youtubeId: "DYyOAmw3sAY",
    blurb:
      "Wrapped in pocket-watch artwork, with a visualiser that has passed 56,000 views on YouTube.",
    facts: [{ label: "Visualiser views", value: "56K+" }],
    accent: "#2BB3A8",
  },
  {
    slug: "go-low",
    title: "Go Low",
    type: "Single",
    year: 2022,
    with: "Sheye Banks",
    cover: covers.goLow,
    length: "3:17",
    spotify: { kind: "track", id: "5GpNvBh0XPq8hqlW6lzEiA" },
    youtubeId: "Sb0pttmDZus",
    blurb: "A link-up with Sheye Banks, released with a visualiser in December 2022.",
    accent: "#FF8A3D",
  },
  {
    slug: "rollercoaster",
    title: "Rollercoaster",
    type: "Single",
    year: 2022,
    cover: covers.rollercoaster,
    length: "3:04",
    spotify: { kind: "track", id: "1UTw69qw3CflZV0XF6atNF" },
    blurb:
      "The cover drops him into an illustrated theme park under pink skies. The official video has passed 70,000 views on YouTube.",
    facts: [{ label: "YouTube views", value: "70K+" }],
    accent: "#D43FB4",
  },
  {
    slug: "love-is-blind",
    title: "Love Is Blind",
    type: "Single",
    year: 2022,
    cover: covers.loveIsBlind,
    length: "2:36",
    spotify: { kind: "track", id: "0owLcsSETdPdqYfEt1pPE3" },
    blurb:
      "First heard on his debut EP, In The Evening. A melodic, Afro-urban take on love and relationships, later released as a single in its own right.",
    accent: "#D7262E",
  },
  {
    slug: "in-the-evening",
    title: "In The Evening",
    type: "EP",
    year: 2021,
    date: "17 September 2021",
    tracks: [
      { title: "Protect Me" },
      { title: "Love Is Blind" },
      { title: "Sengemenge" },
      { title: "Where You Dey Go?" },
      { title: "Nothing" },
    ],
    blurb:
      "His first project: five tracks that each go somewhere different. Hip-hop with Afro drums on Protect Me, Afro-urban melody on Love Is Blind, an Amapiano lift on Sengemenge, a love story on Where You Dey Go? and trap on Nothing.",
    facts: [
      { label: "Released", value: "17 September 2021" },
      { label: "Tracks", value: "5" },
    ],
    accent: "#1E5BD6",
  },
];

// Records by other artists that he appears on
export const features = [
  {
    title: "I DEY BINI",
    artist: "Deejaytmonie x Ojujucalaba",
    year: 2025,
    note: "Official video premiered January 2025.",
    href: "https://youtu.be/FxG1H31bGLc",
    linkLabel: "Watch on YouTube",
  },
  {
    title: "Baba Talk",
    artist: "Nathan Rexx feat. Ojujucalaba",
    year: null as number | null,
    note: "Out on Audiomack.",
    href: null as string | null, // [BABA TALK LINK]
    linkLabel: "Listen",
  },
  {
    title: "Alpha",
    artist: "Pretty Prince & Ojujucalaba",
    year: null as number | null,
    note: "A cross-border record with South African artist Pretty Prince.",
    href: null as string | null, // [ALPHA LINK]
    linkLabel: "Listen",
  },
];

// Everyone he has shared a record with, for the marquee
export const collaborators = [
  "Reechdee",
  "Sheye Banks",
  "Pretty Prince",
  "Nathan Rexx",
  "Deejaytmonie",
  "Jay Usargii",
  "Luwa.Mp4",
];

export const getRelease = (slug: string) => releases.find((r) => r.slug === slug);

export const spotifyUrl = (r: Release) =>
  r.spotify ? `https://open.spotify.com/${r.spotify.kind}/${r.spotify.id}` : ARTIST_SPOTIFY;

export const yearLabel = (r: Release) => (r.year ? String(r.year) : "Latest release");
