"use client";

import { useEffect, useState } from "react";
import type { Texts } from "@/content/texts/cs";
import type { Locale, ProgramDay } from "@/content/types";
import { getConcerts, hoursSinceMidnight, isToday } from "@/lib/concerts";
import { ConcertGrid } from "./ConcertGrid";
import { ConcertList } from "./ConcertList";

type TimetableProps = {
  days: ProgramDay[];
  locale: Locale;
  texts: Texts["program"];
};

export function Timetable({ days, locale, texts }: TimetableProps) {
  const now = useNow();
  const [chosenDate, setChosenDate] = useState("");

  // During the festival the current day opens by itself.
  const chosenDay = days.find((day) => day.date === chosenDate);
  const today = days.find((day) => isToday(day, now));
  const day = chosenDay ?? today ?? days[0];

  const concerts = getConcerts(day, locale);
  const firstHour = Math.floor(Math.min(...concerts.map((concert) => concert.start)));
  const lastHour = Math.ceil(Math.max(...concerts.map((concert) => concert.end)));

  const hour = hoursSinceMidnight(day, now);
  const isFestivalOn = hour >= firstHour && hour <= lastHour;
  const currentHour = isFestivalOn ? hour : null;

  return (
    <>
      <div className="mb-block flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <h1 className="heading text-page-title">{texts.title}</h1>

        <div role="group" aria-label={texts.day} className="flex gap-2 max-sm:w-full">
          {days.map(({ date, label }) => (
            <button
              key={date}
              type="button"
              aria-pressed={date === day.date}
              onClick={() => setChosenDate(date)}
              className="
                heading min-h-16 cursor-pointer bg-neutral-200 px-5 text-[clamp(26px,2.8vw,38px)] outline-black
                hover:bg-secondary aria-pressed:not-hover:bg-black aria-pressed:not-hover:text-white
                max-sm:min-h-14 max-sm:flex-1 max-sm:px-1 max-sm:text-[22px]
              "
            >
              {label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Only one of these two is visible, it depends on the width of the screen. */}
      <ConcertGrid
        concerts={concerts}
        stages={day.stages}
        firstHour={firstHour}
        lastHour={lastHour}
        currentHour={currentHour}
        currentTime={formatTime(now)}
        locale={locale}
      />
      <ConcertList concerts={concerts} currentHour={currentHour} locale={locale} />
    </>
  );
}

// The time on the visitor's phone or computer. It is 0 until the page loads in the browser.
function useNow() {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    updateNow();

    const timer = setInterval(updateNow, 30_000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

function formatTime(time: number) {
  return new Date(time).toLocaleTimeString("cs", { hour: "numeric", minute: "2-digit" });
}