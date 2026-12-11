// Every item here is backed by a public source. Add new coverage at the top.

export const award = {
  title: "Best New Afro-Fusion Artist",
  body: "Galaxy Music Awards",
  short: "GMA",
  edition: "6th edition",
  year: 2025,
  theme: "Unsung Hero",
  venue: "EUI Centre, Port Harcourt, Nigeria",
  nominated: "15 January 2025",
  won: "3 March 2025",
  source: "https://galaxymusicawards.com/award-winners/2025-winners/",
  steps: [
    { date: "15 Jan 2025", title: "Nominated", text: "Named a nominee for Best New Afro-Fusion Artist by the GMA organising committee." },
    { date: "3 Mar 2025", title: "Wins the category", text: "Announced as winner at the sixth edition, held under the theme “Unsung Hero”." },
    { date: "4 Mar 2025", title: "Reported in the press", text: "Independent Newspaper covers the win the next day." },
  ],
};

export type PressItem = {
  outlet: string;
  title: string;
  author: string;
  date: string;
  href: string;
  summary: string;
  tag: string;
  tone: "marigold" | "cobalt" | "cream";
};

export const press: PressItem[] = [
  {
    outlet: "NotJustOk",
    title: "Ojujucalaba’s Art of Musical Experimentation Is Shaping His Afro-Fusion Identity",
    author: "Idris Adeleye",
    date: "14 December 2025",
    href: "https://notjustok.com/article/ojujucalabas-art-of-musical-experimentation-is-shaping-his-afro-fusion-identity/",
    summary:
      "An editorial deep-dive into his catalogue, from the In The Evening EP through to LONDON, Apology and Movie, and how he moves between Afrobeats, hip-hop, melodic trap, Amapiano and Afro-urban sounds.",
    tag: "Feature",
    tone: "marigold",
  },
  {
    outlet: "Independent Newspaper",
    title: "Ojujucalaba Wins Best New Afro-Fusion Artist At 2025 Galaxy Music Awards",
    author: "Abisola Shojobi",
    date: "4 March 2025",
    href: "https://independent.ng/ojujucalaba-wins-best-new-afro-fusion-artist-at-2025-galaxy-music-awards/",
    summary:
      "National news coverage of his win at the sixth Galaxy Music Awards, and of the awards’ focus on emerging talent in Nigerian music.",
    tag: "News",
    tone: "cobalt",
  },
  {
    outlet: "Galaxy Music Awards",
    title: "Official 2025 winners list",
    author: "GMA Organising Committee",
    date: "March 2025",
    href: "https://galaxymusicawards.com/award-winners/2025-winners/",
    summary: "The awards’ own winners page, listing Ojujucalaba as Best New Afro-Fusion Artist 2025.",
    tag: "Official",
    tone: "cream",
  },
];

export const quickFacts = [
  { label: "Stage name", value: "Ojujucalaba" },
  { label: "Real name", value: "Kenneth Oyase Itsuokor" },
  { label: "Sound", value: "Afro-fusion" },
  { label: "Roles", value: "Singer, songwriter, recording artist" },
  { label: "Debut project", value: "In The Evening (EP, 2021)" },
  { label: "Latest album", value: "NO BE OJUJU BE THAT? (2026)" },
  { label: "Award", value: "Best New Afro-Fusion Artist, GMA 2025" },
];
