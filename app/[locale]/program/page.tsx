import { EmptyTimetable } from "@/components/EmptyTimetable";
import { PageLayout } from "@/components/PageLayout";
import { Timetable } from "@/components/Timetable";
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
    <PageLayout background="white" waveStripes={["secondary", "primary"]} wavePhase={0.05}>
      {programReady ? (
        <>
          <Timetable days={program} locale={locale} texts={texts.program} />
          <p className="mt-6 font-semibold">{programNote[locale]}</p>
        </>
      ) : (
        <EmptyTimetable />
      )}
    </PageLayout>
  );
}