// Global facts about the artist and site. Anything in [BRACKETS] is a
// placeholder still to be confirmed. See README "Before launch".

export const site = {
  name: "Ojujucalaba",
  shortName: "Ojuju",
  realName: "Kenneth Oyase Itsuokor",
  role: "Afro-fusion singer, songwriter & recording artist",
  url: "https://[DOMAIN]",
  description:
    "Ojujucalaba (Kenneth Oyase Itsuokor) is a Nigerian Afro-fusion singer, songwriter and recording artist, and winner of Best New Afro-Fusion Artist at the 2025 Galaxy Music Awards.",
  email: "Ojujucalabamusic@gmail.com",
};

import type { Brand } from "@/lib/brand-icons";

export type Social = { label: string; href: string; handle?: string; brand: Brand };

// Only real, confirmed links. Add the rest when they arrive.
export const socials: Social[] = [
  { label: "Spotify", href: "https://open.spotify.com/artist/4OyiGdCFlI1DV0IE6VFRAO", handle: "Ojujucalaba", brand: "spotify" },
  { label: "Audiomack", href: "https://audiomack.com/ojujucalaba", handle: "ojujucalaba", brand: "audiomack" },
  { label: "YouTube", href: "https://www.youtube.com/@ojujucalaba", handle: "@ojujucalaba", brand: "youtube" },
  { label: "Instagram", href: "https://www.instagram.com/ojujucalaba", handle: "@ojujucalaba", brand: "instagram" },
  // { label: "Apple Music", href: "[APPLE MUSIC URL]" },
  // { label: "TikTok", href: "[TIKTOK URL]" },
  // { label: "X", href: "[X URL]" },
];

export const nav = [
  { label: "Home", href: "/" },
  { label: "Music", href: "/music" },
  { label: "Videos", href: "/videos" },
  { label: "About", href: "/about" },
  { label: "Press", href: "/press" },
  { label: "Live", href: "/live" },
];

// Figures from his Spotify recap card. Year to confirm.
export const spotifyRecap = {
  label: "From his Spotify recap",
  stats: [
    { value: 186, suffix: "K", label: "Streams" },
    { value: 31.2, suffix: "K", decimals: 1, label: "Listeners" },
    { value: 152, suffix: "", label: "Countries" },
    { value: 6.1, suffix: "K", decimals: 1, label: "Hours listened" },
  ],
};

export const genres = [
  { name: "Afrobeats", note: "The bounce he builds everything on." },
  { name: "Hip-hop", note: "Bars, attitude and rhythm-first verses." },
  { name: "Melodic trap", note: "Rap that sings, over heavy 808s." },
  { name: "Amapiano", note: "Log-drum grooves made for dancing." },
  { name: "Afro-urban", note: "Street stories with a smooth finish." },
];

export const themes = ["Money", "Hustle", "Love & relationships", "Life", "How people think"];
