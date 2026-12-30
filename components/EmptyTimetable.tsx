import { info, program } from "@/content";
import { labelColors } from "@/lib/labelColors";
import { getLocale, getTexts } from "@/lib/locale";

// Only a decoration. Where the blank blocks of each stage start and how wide they are, in percent.
const blocks = [
  [[11, 11], [33, 11], [56, 11], [78, 19]],
  [[0, 11], [22, 11], [44, 11], [67, 11], [89, 11]],
  [[17, 11], [39, 11], [61, 11], [83, 14]],
];

export async function EmptyTimetable() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <>
      <div className="mb-[clamp(28px,3.4vw,48px)] flex flex-wrap items-end justify-between gap-x-12 gap-y-7">
        <h1 className="heading text-page-title">{texts.program.title}</h1>
        <p className="heading bg-black px-5 pt-4 pb-3 text-[clamp(26px,2.8vw,38px)] text-white">
          {info.dates.short[locale]}
        </p>
      </div>

      <div className="relative border-b-4 border-black">
        {program[0].stages.map((stage, index) => (
          <section key={stage.name[locale]} className="flex border-t-4 border-black">
            <h2 className="heading w-[clamp(68px,9.2vw,132px)] flex-none pt-[clamp(10px,1.2vw,18px)] text-[clamp(22px,2.5vw,36px)] leading-[0.92]">
              {stage.name[locale]}
            </h2>
            <div className="relative h-[clamp(96px,13vw,190px)] flex-1">
              {blocks[index % blocks.length].map(([start, width]) => (
                <div
                  key={start}
                  className={`absolute inset-y-[8%] ${labelColors[stage.color]}`}
                  style={{ left: `${start}%`, width: `calc(${width}% - 4px)` }}
                />
              ))}
            </div>
          </section>
        ))}

        <p className="heading absolute top-1/2 left-[57%] flex -translate-1/2 -rotate-6 flex-col items-start text-[min(8.2vw,92px)] leading-[0.95] whitespace-nowrap">
          <span className="border-4 border-black bg-white px-[0.18em] pt-[0.14em] pb-[0.06em]">
            {texts.program.notReady}
          </span>
          <span className="mt-[0.1em] ml-[0.8em] bg-primary px-[0.18em] pt-[0.14em] pb-[0.08em] text-white">
            {texts.program.readyWhen}
          </span>
        </p>
      </div>
    </>
  );
}