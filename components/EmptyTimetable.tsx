import { info, program } from "@/content";
import type { Locale, Stage } from "@/content/types";
import { labelColors } from "@/lib/labelColors";
import { getLocale, getTexts } from "@/lib/locale";

type BlankProps = {
  stages: Stage[];
  locale: Locale;
};

export async function EmptyTimetable() {
  const locale = await getLocale();
  const texts = await getTexts();
  const { stages } = program[0];

  return (
    <>
      <div className="mb-block flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <h1 className="heading text-page-title">{texts.program.title}</h1>
        <p className="heading bg-black px-5 pt-4 pb-3 text-[clamp(26px,2.8vw,38px)] text-white">
          {info.dates.short[locale]}
        </p>
      </div>

      <div className="relative">
        {/* Only one of these two is visible, the same as in Timetable. */}
        <BlankGrid stages={stages} locale={locale} />
        <BlankList stages={stages} locale={locale} />

        <p
          className="
            heading absolute top-1/2 left-1/2 flex -translate-1/2 -rotate-6 flex-col items-start
            text-[min(9vw,92px)] whitespace-nowrap
          "
        >
          <span className="border-4 border-black bg-white px-[0.18em] pt-[0.12em]">
            {texts.program.notReady}
          </span>
          <span className="mt-[0.1em] ml-[0.8em] bg-primary px-[0.18em] pt-[0.12em] text-white">
            {texts.program.readyWhen}
          </span>
        </p>
      </div>
    </>
  );
}

// Looks like ConcertGrid without the concerts, for big screens.
function BlankGrid({ stages, locale }: BlankProps) {
  // Every stage has its blocks placed differently.
  const rows = [
    { blockCount: 4, placement: "justify-around" },
    { blockCount: 5, placement: "justify-between" },
    { blockCount: 4, placement: "justify-evenly" },
  ];

  return (
    <div className="border-b-4 border-black max-xl:hidden">
      {stages.map((stage, stageIndex) => {
        const { blockCount, placement } = rows[stageIndex % rows.length];
        const blocks = Array.from({ length: blockCount }, (_, index) => index);

        return (
          <section key={stage.name[locale]} className="flex border-t-4 border-black">
            <h2 className="heading w-33 flex-none pt-4 text-[36px]">{stage.name[locale]}</h2>
            <div className={`flex h-48 flex-1 py-4 ${placement}`}>
              {blocks.map((block) => (
                <div key={block} className={`w-[11%] ${labelColors[stage.color]}`} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

// Looks like ConcertList without the concerts, for phones and tablets.
function BlankList({ stages, locale }: BlankProps) {
  // One row for each width, so that the blank names are not all equally long.
  const nameWidths = ["w-3/5", "w-2/5", "w-4/5", "w-1/2", "w-2/3", "w-2/5", "w-3/4", "w-1/2"];

  return (
    <ol aria-hidden className="border-b-4 border-black xl:hidden">
      {nameWidths.map((nameWidth, index) => {
        const stage = stages[index % stages.length];

        return (
          <li
            key={index}
            className="-mx-2.5 flex min-h-18 items-center gap-3.5 border-t-4 border-black px-2.5"
          >
            <div className="h-7 w-15 flex-none bg-neutral-200" />
            <div className="flex-1">
              <div className={`h-8 bg-neutral-200 ${nameWidth}`} />
            </div>
            <span
              className={`heading flex-none px-2 pt-2 pb-1.5 text-[20px] ${labelColors[stage.color]}`}
            >
              {stage.name[locale]}
            </span>
          </li>
        );
      })}
    </ol>
  );
}