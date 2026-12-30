import { bandRows } from "@/content";
import type { Locale, ProgramDay, Stage } from "@/content/types";

export type Concert = {
  name: string;
  genre?: string;
  /** The same link as on the line-up page. */
  url?: string;
  stage: Stage;
  /** The start as people read it, for example "17:30". */
  time: string;
  /** Hours since the midnight before the festival day. 17:30 is 17.5 and 0:30 at night is 24.5. */
  start: number;
  end: number;
};

// A festival day ends at 6 in the morning.
const morning = 6;
const millisecondsPerHour = 60 * 60 * 1000;

const bands = bandRows.flatMap((row) => row.bands);

export function getConcerts(day: ProgramDay, locale: Locale): Concert[] {
  return day.stages.flatMap((stage) =>
    stage.slots.map((slot) => {
      const name = typeof slot.name === "string" ? slot.name : slot.name[locale];

      return {
        name,
        genre: slot.genre,
        url: findBandUrl(name),
        stage,
        time: slot.from,
        start: toHours(slot.from),
        end: toHours(slot.to),
      };
    }),
  );
}

/** How many hours have passed since the midnight before the festival day. */
export function hoursSinceMidnight(day: ProgramDay, now: number) {
  const midnight = new Date(`${day.date}T00:00`).getTime();
  return (now - midnight) / millisecondsPerHour;
}

export function isToday(day: ProgramDay, now: number) {
  const hour = hoursSinceMidnight(day, now);
  return hour >= morning && hour < 24 + morning;
}

function toHours(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const isAfterMidnight = hours < morning;
  const result = hours + minutes / 60;
  return isAfterMidnight ? result + 24 : result;
}

function findBandUrl(concertName: string) {
  // \u00AD is the invisible mark that allows a long name to be split into two lines.
  const name = concertName.replace("\u00AD", "");
  // The name in the line-up may be longer, for example with "(JP)" at the end.
  return bands.find((band) => band.name.startsWith(name))?.url;
}