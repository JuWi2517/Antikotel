import { Timetable } from "@/components/Timetable";
import { Wave } from "@/components/Wave";
import { EmptyTimetable } from "@/components/EmptyTimetable";
import { program, programNote, programReady } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/program", texts.program.title);
}

export default async function ProgramPage() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <main>
      <div className="bg-white text-black"> 
        <div className="page-width pt-page-top pb-[clamp(32px,4vw,56px)]">
          {programReady ? (
            <>
              <Timetable days={program} locale={locale} texts={texts.program} />
              <p className="mt-6 font-semibold">{programNote[locale]}</p>
            </>
          ) : (
            <EmptyTimetable />
          )}
        </div>
      </div>
      <Wave above="white" stripes={["secondary", "primary"]} below="dark" phase={0.05} />
    </main>
  );
}
