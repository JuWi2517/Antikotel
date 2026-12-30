import { info, program } from "@/content";
import { labelColors } from "@/lib/labelColors";
import { getLocale, getTexts } from "@/lib/locale";

// The blank blocks are only a decoration. Every stage has them placed differently.
const blankRows = [
  { blockCount: 4, placement: "justify-around" },
  { blockCount: 5, placement: "justify-between" },
  { blockCount: 4, placement: "justify-evenly" },
];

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

      <div className="relative border-b-4 border-black">
        {stages.map((stage, stageIndex) => {
          const { blockCount, placement } = blankRows[stageIndex % blankRows.length];
          const blocks = Array.from({ length: blockCount }, (_, index) => index);

          return (
            <section key={stage.name[locale]} className="flex border-t-4 border-black">
              <h2 className="heading w-[clamp(68px,9.2vw,132px)] flex-none pt-[clamp(10px,1.2vw,18px)] text-[clamp(22px,2.5vw,36px)]">
                {stage.name[locale]}
              </h2>
              <div className={`flex h-[clamp(96px,13vw,190px)] flex-1 py-[1.2%] ${placement}`}>
                {blocks.map((block) => (
                  <div key={block} className={`w-[11%] ${labelColors[stage.color]}`} />
                ))}
              </div>
            </section>
          );
        })}

        <p
          className="
            heading absolute top-1/2 left-[57%] flex -translate-1/2 -rotate-6 flex-col items-start
            text-[min(8.2vw,92px)] whitespace-nowrap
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