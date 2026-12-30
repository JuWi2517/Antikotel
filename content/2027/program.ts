import type { Localized, ProgramDay, Stage } from "../types";

const stageA: Stage = { name: { cs: "Stage A", en: "Stage A" }, color: "primary" };
const stageB: Stage = { name: { cs: "Stage B", en: "Stage B" }, color: "black" };
const stageC: Stage = { name: { cs: "Stage C", en: "Stage C" }, color: "secondary" };


export const programNote: Localized = {
  cs: "Změna programu vyhrazena.",
  en: "The program may change.",
};

// Change to true when the program is ready to be published.
export const programReady = false;

// Times after midnight belong to the day that started the evening before.
export const program: ProgramDay[] = [
  {
    date: "2027-05-28",
    label: { cs: "Pátek 28. 5.", en: "Friday 28 May" },
    stages: [
      {
        ...stageA,
        slots: [
          { from: "17:00", to: "18:00", name: "Nostra", genre: "rock" },
          { from: "19:00", to: "20:00", name: "Marmota", genre: "indie" },
          { from: "21:00", to: "22:00", name: "Krajina Ró", genre: "folk rock" },
          { from: "23:00", to: "0:45", name: "Hentai Corporation", genre: "hard rock" },
        ],
      },
      {
        ...stageB,
        slots: [
          { from: "16:00", to: "17:00", name: "Pan Demos", genre: "punk" },
          { from: "18:00", to: "19:00", name: "Alfred", genre: "pop rock" },
          { from: "20:00", to: "21:00", name: "Najust", genre: "grunge" },
          { from: "22:00", to: "23:00", name: "Bluesable", genre: "blues" },
          { from: "0:00", to: "1:00", name: "Les Symboles", genre: "post-punk" },
        ],
      },
      {
        ...stageC,
        slots: [
          { from: "17:30", to: "18:30", name: "Tak to zkusíme?", genre: "pop punk" },
          { from: "19:30", to: "20:30", name: "Humus Debilitae", genre: "grindcore" },
          { from: "21:30", to: "22:30", name: "Funkus", genre: "funk" },
        ],
      },
    ],
  },
  {
    date: "2027-05-29",
    label: { cs: "Sobota 29. 5.", en: "Saturday 29 May" },
    stages: [
      {
        ...stageA,
        slots: [
          { from: "14:00", to: "15:00", name: "Deaken", genre: "metal" },
          { from: "16:00", to: "17:00", name: "Furt rovně", genre: "punk rock" },
          { from: "18:00", to: "19:00", name: "Paralet", genre: "alternative" },
          { from: "20:00", to: "21:00", name: "Definitivní Ententýk", genre: "ska" },
          { from: "22:00", to: "23:00", name: "Bokura no Kokoro Kessha", genre: "j-rock" },
          { from: "0:00", to: "1:00", name: "Slammed by Critics", genre: "hardcore" },
        ],
      },
      {
        ...stageB,
        slots: [
          { from: "15:00", to: "16:00", name: "Coffee to Help", genre: "indie rock" },
          { from: "17:00", to: "18:00", name: "K.U.T.U.B", genre: "rap" },
          { from: "19:00", to: "20:00", name: "Fetus in Fetu", genre: "death metal" },
          { from: "21:00", to: "22:00", name: "The Rohotoče", genre: "folk" },
          // \u00AD marks the place where a long name may be split into two lines.
          { from: "23:00", to: "0:00", name: "Death\u00ADblower", genre: "thrash metal" },
        ],
      },
      {
        ...stageC,
        slots: [
          { from: "15:30", to: "16:30", name: "Yaer of Pluto", genre: "stoner rock" },
          { from: "17:30", to: "18:30", name: "La‘Díra", genre: "crossover" },
          { from: "19:30", to: "20:30", name: "Red Hot Čili Pepa", genre: "funk rock" },
          { from: "21:30", to: "22:45", name: "Anatol Svahilec", genre: "slam poetry" },
        ],
      },
    ],
  },
];
