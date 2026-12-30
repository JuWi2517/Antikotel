import type { Locale, Stage } from "@/content/types";
import type { Concert } from "@/lib/concerts";
import { labelColors } from "@/lib/labelColors";

type ConcertGridProps = {
  concerts: Concert[];
  stages: Stage[];
  firstHour: number;
  lastHour: number;
  /** null when the festival is not on. */
  currentHour: number | null;
  currentTime: string;
  locale: Locale;
};

// The timetable for big screens: hours go from left to right and every stage has its own row.
export function ConcertGrid({
  concerts,
  stages,
  firstHour,
  lastHour,
  currentHour,
  currentTime,
  locale,
}: ConcertGridProps) {
  const hourCount = lastHour - firstHour;
  const hours = Array.from({ length: hourCount }, (_, index) => firstHour + index);
  const nameSize = hourCount > 9 ? "text-[29px]" : "text-[36px]";

  // The hours, the concerts and the line with the current time are all placed by these two.
  const leftOf = (hour: number) => `${((hour - firstHour) / hourCount) * 100}%`;
  const widthOf = (concert: Concert) => `${((concert.end - concert.start) / hourCount) * 100}%`;

  return (
    <div className="relative border-b-4 border-black max-xl:hidden">
      {currentHour !== null && (
        <div className="absolute inset-y-0 right-0 left-33">
          <div
            className="absolute inset-y-0 z-1 w-1 -translate-x-1/2 bg-blue-600"
            style={{ left: leftOf(currentHour) }}
          >
            <span className="heading absolute bottom-full left-1/2 -translate-x-1/2 bg-blue-600 px-2 pt-1.5 pb-1 text-[26px] text-white">
              {currentTime}
            </span>
          </div>
        </div>
      )}

      <div className="relative ml-33 h-10">
        {hours.map((hour) => (
          <span
            key={hour}
            className="heading absolute pl-2 text-[26px]"
            style={{ left: leftOf(hour) }}
          >
            {hour % 24}:00
          </span>
        ))}
      </div>

      {stages.map((stage) => (
        <section key={stage.name[locale]} className="flex border-t-4 border-black">
          <h2 className="heading w-33 flex-none pt-4 text-[36px]">{stage.name[locale]}</h2>

          <div className="relative h-52 flex-1">
            {hours.map((hour) => (
              <span
                key={hour}
                className="absolute inset-y-0 w-0.5 bg-black/14"
                style={{ left: leftOf(hour) }}
              />
            ))}

            {concerts
              .filter((concert) => concert.stage === stage)
              .map((concert) => {
                const isOver = currentHour !== null && concert.end <= currentHour;

                return (
                  <a
                    key={concert.time}
                    href={concert.url}
                    target="_blank"
                    className={`
                      absolute inset-y-4 overflow-hidden px-2.5 pt-3 pb-2 outline-black transition-transform duration-200
                      ${labelColors[stage.color]}
                      ${concert.url ? "hover:-rotate-2" : ""}
                      ${isOver ? "opacity-40" : ""}
                    `}
                    style={{
                      left: leftOf(concert.start),
                      width: `calc(${widthOf(concert)} - 4px)`,
                    }}
                  >
                    <p className="mb-2 text-[16px] leading-none font-bold">{concert.time}</p>
                    <h3 className={`heading ${nameSize}`}>{concert.name}</h3>
                    {concert.genre && (
                      <p className="heading mt-1 text-[22px]">({concert.genre})</p>
                    )}
                  </a>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}