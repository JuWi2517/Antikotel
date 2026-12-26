"use client";

import { useEffect, useState } from "react";
import type { Texts } from "@/content/texts/cs";
import type { Locale, ProgramDay, Slot } from "@/content/types";
import { labelColors } from "@/lib/labelColors";
import { bandRows } from "@/content";

type TimetableProps = {
  days: ProgramDay[];
  locale: Locale;
  texts: Texts["program"];
};

// "0:30" becomes 24.5, because it still belongs to the evening before.
function toHours(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const isAfterMidnight = hours < 6;
  return hours + minutes / 60 + (isAfterMidnight ? 24 : 0);
}

// Hours since midnight of the given day, by the clock of the visitor's phone or computer.
function hoursSince(date: string, now: number) {
  return (now - new Date(`${date}T00:00`).getTime()) / (60 * 60 * 1000);
}

export function Timetable({ days, locale, texts }: TimetableProps) {
  const [chosenDay, setChosenDay] = useState<number | null>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const updateNow = () => setNow(Date.now());
    updateNow();
    const timer = setInterval(updateNow, 30_000);
    return () => clearInterval(timer);
  }, []);

  // During the festival the current day opens by itself. A festival day ends at 6 in the morning.
  const today = days.findIndex(({ date }) => {
    const hour = hoursSince(date, now);
    return hour >= 6 && hour < 30;
  });
  const dayIndex = chosenDay ?? Math.max(today, 0);
  const { date, stages } = days[dayIndex];

  const slots = stages.flatMap((stage) => stage.slots.map((slot) => ({ ...slot, stage })));
  const slotsByTime = slots.toSorted((a, b) => toHours(a.from) - toHours(b.from));

  const firstHour = Math.floor(Math.min(...slots.map((slot) => toHours(slot.from))));
  const lastHour = Math.ceil(Math.max(...slots.map((slot) => toHours(slot.to))));
  const hourCount = lastHour - firstHour;
  const hours = Array.from({ length: hourCount }, (_, index) => firstHour + index);

  const currentHour = hoursSince(date, now);
  const isOn = currentHour >= firstHour && currentHour <= lastHour;
  const currentTime = new Date(now).toLocaleTimeString("cs", {
    hour: "numeric",
    minute: "2-digit",
  });
  const isOver = (slot: Slot) => isOn && toHours(slot.to) <= currentHour;
  const isPlaying = (slot: Slot) =>
    isOn && toHours(slot.from) <= currentHour && toHours(slot.to) > currentHour;

  const position = (hour: number) => `${((hour - firstHour) / hourCount) * 100}%`;
  const width = (slot: Slot) => `${((toHours(slot.to) - toHours(slot.from)) / hourCount) * 100}%`;
  const nameOf = (slot: Slot) => (typeof slot.name === "string" ? slot.name : slot.name[locale]);

  // Ignores the \u00AD in program names and endings like "(JP)" in the line-up.
  const linkOf = (slot: Slot) =>
    bandRows
      .flatMap((row) => row.bands)
      .find((band) => band.name.startsWith(nameOf(slot).replace("\u00AD", "")))?.url;
  return (
    <>
      <div className="mb-[clamp(28px,3.4vw,48px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <h1 className="heading text-page-title">{texts.title}</h1>
        <div
          role="group"
          aria-label={texts.day}
          className="flex flex-wrap gap-2 max-[480px]:w-full"
        >
          {days.map((day, index) => (
            <button
              key={day.label[locale]}
              type="button"
              aria-pressed={index === dayIndex}
              onClick={() => setChosenDay(index)}
              className="heading min-h-16 cursor-pointer bg-[#E6E6E6] px-5 text-[clamp(26px,2.8vw,38px)] outline-black hover:bg-secondary hover:text-black aria-pressed:not-hover:bg-black aria-pressed:not-hover:text-white max-[480px]:min-h-14 max-[480px]:flex-1 max-[480px]:px-1 max-[480px]:text-[22px] max-[480px]:whitespace-nowrap"
            >
              {day.label[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="relative border-b-4 border-black max-[1280px]:hidden">
        {isOn && (
          <div className="absolute inset-y-0 right-0 left-[132px]">
            <div
              className="absolute inset-y-0 z-1 w-1 -translate-x-1/2 bg-[#0057FF]"
              style={{ left: position(currentHour) }}
            >
                <span className="heading absolute bottom-full left-1/2 -translate-x-1/2 bg-[#0057FF] px-2 pt-1.5 pb-1 text-[26px] text-white">
                {currentTime}
              </span>
            </div>
          </div>
        )}

        <div className="relative ml-[132px] h-10">
          {hours.map((hour) => (
            <span
              key={hour}
              className="heading absolute pl-2 text-[26px]"
              style={{ left: position(hour) }}
            >
              {hour % 24}:00
            </span>
          ))}
        </div>

        {stages.map((stage) => (
          <section key={stage.name[locale]} className="flex border-t-4 border-black">
            <h2 className="heading w-[132px] flex-none pt-[18px] pr-3 text-[36px] leading-[0.92]">
              {stage.name[locale]}
            </h2>
            <div className="relative h-52 flex-1">
              {hours.map((hour) => (
                <span
                  key={hour}
                  className="absolute inset-y-0 w-0.5 bg-black/14"
                  style={{ left: position(hour) }}
                />
              ))}
              {stage.slots.map((slot) => (
               <a
                  key={slot.from}
                  href={linkOf(slot)}
                  target="_blank"
                  className={`absolute inset-y-4 overflow-hidden pt-3 pr-2 pb-2 pl-2.5 outline-black transition-transform duration-200 ${linkOf(slot) ? "hover:-rotate-2" : ""} ${labelColors[stage.color]} ${isOver(slot) ? "opacity-40" : ""}`}
                  style={{
                    left: position(toHours(slot.from)),
                    width: `calc(${width(slot)} - 4px)`,
                  }}
                >
                  <p className="mb-2 text-[16px] leading-none font-bold">{slot.from}</p>
                  <h3
                    className={`heading leading-[0.96] ${hourCount > 9 ? "text-[29px]" : "text-[36px]"}`}
                  >
                    {nameOf(slot)}
                    {slot.genre && <span className="mt-1 block text-[22px]">({slot.genre})</span>}
                  </h3>
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      <ol className="border-b-4 border-black min-[1280px]:hidden">
        {slotsByTime.map((slot) => (
          <li key={`${slot.from} ${slot.stage.name[locale]}`}>
              <a
                href={linkOf(slot)}
                target="_blank"
                className={`heading -mx-2.5 flex min-h-18 items-center gap-3.5 border-t-4 border-black px-2.5 leading-[0.95] outline-black ${isPlaying(slot) ? "bg-primary text-white" : ""} ${isOver(slot) ? "opacity-40" : ""}`}
              >
                <span className="w-[62px] flex-none text-[28px]">{slot.from}</span>
                <span className="min-w-0 flex-1 py-3 text-[34px]">
                  {nameOf(slot)}
                  {slot.genre && <span className="text-[22px] bottom-1 relative"> ({slot.genre})</span>}
                </span>
                <span
                  className={`flex-none px-[9px] pt-[7px] pb-1.5 text-[20px] leading-none ${labelColors[slot.stage.color]}`}
                >
                  {slot.stage.name[locale]}
                </span>
              </a>
            </li>
        ))}
      </ol>
    </>
  );
}