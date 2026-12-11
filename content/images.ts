// Every image used on the site lives here, so swapping one is a one-line change.
import goldChair from "@/assets/images/photos/gold-chair.jpg";
import bluePortrait from "@/assets/images/photos/blue-portrait.jpg";
import goldMotion from "@/assets/images/photos/gold-motion.jpg";
import creamCap from "@/assets/images/photos/cream-cap.jpg";

import heroStudio from "@/assets/images/heroes/studio.jpg";
import heroRaffia from "@/assets/images/heroes/raffia.jpg";
import heroPress from "@/assets/images/heroes/press-trophy.jpg";
import heroCrowd from "@/assets/images/heroes/crowd.jpg";
import heroFilm from "@/assets/images/heroes/film-table.jpg";
import heroBackstage from "@/assets/images/heroes/backstage.jpg";
import heroSpotlight from "@/assets/images/heroes/spotlight-stage.jpg";
import heroTrails from "@/assets/images/heroes/light-trails.jpg";

import flyerWhoIsEhiii from "@/assets/images/flyers/whoisehiii.jpg";
import flyerAfterParty from "@/assets/images/flyers/after-party.jpg";
import flyerOrlando from "@/assets/images/flyers/orlando-owoh-festival.jpg";
import flyerBabaTalk from "@/assets/images/flyers/baba-talk.jpg";
import spotifyRecapCard from "@/assets/images/flyers/spotify-recap.jpg";

import coverMovie from "@/assets/images/covers/movie.jpg";
import coverAlbum from "@/assets/images/covers/no-be-ojuju-be-that.jpg";
import coverApology from "@/assets/images/covers/apology.jpg";
import coverLondon from "@/assets/images/covers/london.jpg";
import coverHowFar from "@/assets/images/covers/how-far.jpg";
import cover12 from "@/assets/images/covers/12-oclock.jpg";
import coverGoLow from "@/assets/images/covers/go-low.jpg";
import coverRollercoaster from "@/assets/images/covers/rollercoaster.jpg";
import coverLoveIsBlind from "@/assets/images/covers/love-is-blind.jpg";

import vidApology from "@/assets/images/videos/apology.jpg";
import vidHowFar from "@/assets/images/videos/how-far.jpg";
import vidIDeyBini from "@/assets/images/videos/i-dey-bini.jpg";

export const photos = { goldChair, bluePortrait, goldMotion, creamCap };

export const heroes = {
  studio: heroStudio,
  raffia: heroRaffia,
  press: heroPress,
  crowd: heroCrowd,
  film: heroFilm,
  backstage: heroBackstage,
  spotlight: heroSpotlight,
  trails: heroTrails,
};

export const flyers = {
  whoIsEhiii: flyerWhoIsEhiii,
  afterParty: flyerAfterParty,
  orlando: flyerOrlando,
  babaTalk: flyerBabaTalk,
  spotifyRecap: spotifyRecapCard,
};

export const covers = {
  movie: coverMovie,
  album: coverAlbum,
  apology: coverApology,
  london: coverLondon,
  howFar: coverHowFar,
  twelve: cover12,
  goLow: coverGoLow,
  rollercoaster: coverRollercoaster,
  loveIsBlind: coverLoveIsBlind,
};

export const videoStills = { apology: vidApology, howFar: vidHowFar, iDeyBini: vidIDeyBini };

// Photo captions for the gallery (photographer credit to confirm)
export const gallery = [
  { src: goldChair, alt: "Ojujucalaba seated on a cane chair against a marigold backdrop" },
  { src: bluePortrait, alt: "Ojujucalaba in shades, head lowered, lit in deep blue" },
  { src: goldMotion, alt: "Ojujucalaba in motion blur against a golden wall" },
  { src: creamCap, alt: "Ojujucalaba in a green cap and studded white gloves, hands over his face" },
];
