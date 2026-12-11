import type { StaticImageData } from "next/image";
import { flyers } from "./images";

export type Show = {
  slug: string;
  name: string;
  presenter: string;
  day: string;
  month: string;
  year: number | null; // null = year to confirm
  time?: string;
  venue: string;
  city: string;
  billing: string;
  flyer: StaticImageData;
  note?: string;
};

// Most recent first
export const shows: Show[] = [
  {
    slug: "whoisehiii-the-experience",
    name: "WhoIsEhiii: The Experience",
    presenter: "Go Hard Records",
    day: "27",
    month: "Nov",
    year: 2026,
    time: "8 PM",
    venue: "Opal Lagos",
    city: "Victoria Island, Lagos",
    billing: "Live performance",
    flyer: flyers.whoIsEhiii,
    note: "Music, energy, connection.",
  },
  {
    slug: "the-after-party",
    name: "The After Party",
    presenter: "TVC Entertainment",
    day: "27",
    month: "Nov",
    year: null,
    time: "6 PM",
    venue: "[VENUE]",
    city: "Lagos",
    billing: "Guest artiste",
    flyer: flyers.afterParty,
    note: "Live music and a celebrity meet and greet. Strictly by invitation.",
  },
  {
    slug: "dr-orlando-owoh-music-festival",
    name: "Dr. Orlando Owoh Music Festival",
    presenter: "LJ Entertainment",
    day: "7",
    month: "Nov",
    year: null,
    venue: "Kyma Elegushi Beach",
    city: "Lekki, Lagos",
    billing: "Confirmed act",
    flyer: flyers.orlando,
    note: "A beach festival named after highlife great Dr. Orlando Owoh.",
  },
];
