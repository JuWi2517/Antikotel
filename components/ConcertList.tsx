import type { Locale } from "@/content/types";
import type { Concert } from "@/lib/concerts";
import { labelColors } from "@/lib/labelColors";

type ConcertListProps = {
  concerts: Concert[];
  /** null when the festival is not on. */
  currentHour: number | null;
  locale: Locale;
};

// The timetable for phones: all concerts under each other, sorted by time.
export function ConcertList({ concerts, currentHour, locale }: ConcertListProps) {
  const sortedConcerts = concerts.toSorted((a, b) => a.start - b.start);

  return (
    <ol className="border-b-4 border-black xl:hidden">
      {sortedConcerts.map((concert) => {
        const stageName = concert.stage.name[locale];
        const hasStarted = currentHour !== null && concert.start <= currentHour;
        const isOver = currentHour !== null && concert.end <= currentHour;
        const isPlaying = hasStarted && !isOver;

        return (
          <li key={`${concert.time} ${stageName}`}>
            <a
              href={concert.url}
              target="_blank"
              className={`
                heading -mx-2.5 flex min-h-18 items-center gap-3.5 border-t-4 border-black px-2.5 outline-black
                ${isPlaying ? "bg-primary text-white" : ""}
                ${isOver ? "opacity-40" : ""}
              `}
            >
              <span className="w-15 flex-none text-[28px]">{concert.time}</span>

              <span className="min-w-0 flex-1 py-3 text-[34px]">
                {concert.name}
                {concert.genre && (
                  <span className="relative bottom-1 text-[22px]"> ({concert.genre})</span>
                )}
              </span>

              <span
                className={`flex-none px-2 pt-2 pb-1.5 text-[20px] ${labelColors[concert.stage.color]}`}
              >
                {stageName}
              </span>
            </a>
          </li>
        );
      })}
    </ol>
  );
}