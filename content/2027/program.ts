import type { Localized, ProgramDay, Stage } from "../types";

const stageA: Stage = { name: { cs: "Stage A", en: "Stage A" }, color: "primary" };
const stageB: Stage = { name: { cs: "Stage B", en: "Stage B" }, color: "black" };
const stageC: Stage = { name: { cs: "Stage C", en: "Stage C" }, color: "secondary" };


export const programNote: Localized = {
  cs: "Změna programu vyhrazena.",
  en: "The program may change.",
};

// Times after midnight belong to the day that started the evening before.
export const program: ProgramDay[] = [
  {
    date: "2026-12-22",
    label: { cs: "Pátek 28. 5.", en: "Friday 28 May" },
    stages: [
      {
        ...stageA,
        slots: [
          { from: "17:00", to: "18:00", name: "Nostra" },
          { from: "19:00", to: "20:00", name: "Marmota" },
          { from: "21:00", to: "22:00", name: "Krajina Ró" },
          { from: "23:00", to: "0:45", name: "Hentai Corporation" },
        ],
      },
      {
        ...stageB,
        slots: [
          { from: "16:00", to: "17:00", name: "Pan Demos" },
          { from: "18:00", to: "19:00", name: "Alfred" },
          { from: "20:00", to: "21:00", name: "Najust" },
          { from: "22:00", to: "23:00", name: "Bluesable" },
          { from: "0:00", to: "1:00", name: "Les Symboles" },
        ],
      },
            {
        ...stageC,
        slots: [
          { from: "17:30", to: "18:30", name: "Tak to zkusíme?" },
          { from: "19:30", to: "20:30", name: "Humus Debilitae" },
          { from: "21:30", to: "22:30", name: "Funkus" },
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
          { from: "14:00", to: "15:00", name: "Deaken" },
          { from: "16:00", to: "17:00", name: "Furt rovně" },
          { from: "18:00", to: "19:00", name: "Paralet" },
          { from: "20:00", to: "21:00", name: "Definitivní Ententýk" },
          { from: "22:00", to: "23:00", name: "Bokura no Kokoro Kessha" },
          { from: "0:00", to: "1:00", name: "Slammed by Critics" },
        ],
      },
      {
        ...stageB,
        slots: [
          { from: "15:00", to: "16:00", name: "Coffee to Help" },
          { from: "17:00", to: "18:00", name: "K.U.T.U.B" },
          { from: "19:00", to: "20:00", name: "Fetus in Fetu" },
          { from: "21:00", to: "22:00", name: "The Rohotoče" },
          // \u00AD marks the place where a long name may be split into two lines.
          { from: "23:00", to: "0:00", name: "Death\u00ADblower" },
        ],
      },
            {
        ...stageC,
        slots: [
          { from: "15:30", to: "16:30", name: "Yaer of Pluto" },
          { from: "17:30", to: "18:30", name: "La‘Díra" },
          { from: "19:30", to: "20:30", name: "Red Hot Čili Pepa" },
          { from: "21:30", to: "22:45", name: "Anatol Svahilec" },
        ],
      },
    ],
  },
];
