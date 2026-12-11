import type { StaticImageData } from "next/image";
import { covers, videoStills } from "./images";

export type Video = {
  id: string; // YouTube video ID
  title: string;
  artist: string;
  kind: "Official video" | "Visualiser" | "Video";
  date: string;
  year: number;
  poster: StaticImageData;
  release?: string; // slug of the matching release
};

// Newest first. Only confirmed IDs. Two more links (Io62TaVHOxU, 5dgU2xHKwNg)
// are waiting for titles; see README.
export const videos: Video[] = [
  {
    id: "Zld8QFgwjxE",
    title: "Apology",
    artist: "Ojujucalaba & Reechdee",
    kind: "Official video",
    date: "August 2026",
    year: 2026,
    poster: videoStills.apology,
    release: "apology",
  },
  {
    id: "EHxORMrvjrU",
    title: "LONDON",
    artist: "Ojujucalaba",
    kind: "Official video",
    date: "March 2026",
    year: 2026,
    poster: covers.london,
    release: "london",
  },
  {
    id: "Zx01iop3Ayw",
    title: "How Far?",
    artist: "Ojujucalaba",
    kind: "Video",
    date: "July 2025",
    year: 2025,
    poster: videoStills.howFar,
    release: "how-far",
  },
  {
    id: "DYyOAmw3sAY",
    title: "12 O'Clock",
    artist: "Ojujucalaba",
    kind: "Visualiser",
    date: "2025",
    year: 2025,
    poster: covers.twelve,
    release: "12-oclock",
  },
  {
    id: "FxG1H31bGLc",
    title: "I DEY BINI",
    artist: "Deejaytmonie x Ojujucalaba",
    kind: "Official video",
    date: "January 2025",
    year: 2025,
    poster: videoStills.iDeyBini,
  },
  {
    id: "Sb0pttmDZus",
    title: "Go Low",
    artist: "Sheye Banks & Ojujucalaba",
    kind: "Visualiser",
    date: "December 2022",
    year: 2022,
    poster: covers.goLow,
    release: "go-low",
  },
];

export const YOUTUBE_CHANNEL = "https://www.youtube.com/@ojujucalaba";
