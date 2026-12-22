import type { Localized, Photo } from "../types";
import photo1 from "./images/kids-1.svg";
import photo2 from "./images/kids-2.svg";
import photo3 from "./images/kids-3.svg";
import photo4 from "./images/kids-4.svg";

export const kidsText: Localized[] = [
  {
    cs: "Každý rok má jiné téma a k tomu dílny, hry a soutěže. Už jsme hledali poklad Roalda Dahla, skočili si do pravěku, vystudovali vílí lyceum a vydali se za královskou korunou.",
    en: "Every year has its own theme, with workshops, games and contests. So far we have searched for Roald Dahl’s treasure, jumped back to prehistoric times, graduated from a fairy academy and set out to find the royal crown.",
  },
  {
    cs: "[Téma, den a čas pro rok 2027.]",
    en: "[Theme, day and time for 2027.]",
  },
];

export const kidsPhotos: Photo[] = [
  { image: photo1, alt: { cs: "[Popis fotky 1]", en: "[Photo 1 description]" } },
  { image: photo2, alt: { cs: "[Popis fotky 2]", en: "[Photo 2 description]" } },
  { image: photo3, alt: { cs: "[Popis fotky 3]", en: "[Photo 3 description]" } },
  { image: photo4, alt: { cs: "[Popis fotky 4]", en: "[Photo 4 description]" } },
];
