import { BandLabels } from "@/components/BandLabels";
import { Hero } from "@/components/Hero";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { TicketList } from "@/components/TicketList";
import { Wave } from "@/components/Wave";
import { bandRows, faq, info, kidsPhotos, kidsText } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";
import Link from "next/link";

export const generateMetadata = () => pageMetadata("");

const teaserRows = bandRows.slice(0, 3);
const hasBands = teaserRows.some((row) => row.bands.some((band) => band.name));

export default async function HomePage() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <main>
      <Hero />
                <section className="page-width pt-[clamp(16px,2vw,28px)] pb-[clamp(20px,2.4vw,36px)]">
          {hasBands ? (
            <>
              <h2 className="heading mb-[clamp(22px,2.8vw,40px)] text-center text-[clamp(88px,15vw,216px)] leading-[0.95]">
                Line-up
              </h2>
              <BandLabels rows={teaserRows} />
            </>
          ) : (
            <h2 className="heading flex flex-col items-center py-[2vw] leading-[0.83] whitespace-nowrap">
              <span className="-rotate-2 bg-white px-[0.12em] pt-[0.16em] pb-[0.1em] text-[min(36vw,290px)] text-black">
                Line-up
              </span>
              <span className="relative -mt-[0.16em] ml-[min(12vw,1.5em)] rotate-2 bg-primary px-[0.14em] pt-[0.17em] pb-[0.12em] text-[min(23vw,180px)]">
                {texts.home.soon}
              </span>
            </h2>
          )}
          <div className="mt-[clamp(26px,3vw,44px)] flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            <Link
              href={hasBands ? `/${locale}/lineup` : info.contact.instagram}
              className="heading inline-flex min-h-[clamp(72px,7vw,104px)] items-center bg-white px-[clamp(28px,3vw,44px)] text-[clamp(38px,4vw,58px)] text-black outline-secondary hover:bg-secondary"
            >
              {hasBands ? texts.home.fullLineup : texts.home.followUs}
            </Link>
          </div>
        </section>
        <Wave above="dark" stripes={["white", "secondary"]} below="primary" phase={0.2} />

        <section className="relative overflow-hidden bg-primary">
          <div className="page-width flex flex-wrap items-start justify-between gap-x-14 gap-y-10 pt-[clamp(12px,1.6vw,24px)] pb-[clamp(140px,18vw,266px)]">
            <div className="min-w-0 flex-[1_1_460px] pt-[min(3vw,44px)]">
              <h2 className="heading text-[clamp(88px,14vw,202px)] leading-[0.84]">
                {texts.home.kids}
              </h2>
              <div className="mt-[clamp(22px,2.6vw,36px)] mb-[clamp(24px,2.8vw,40px)] max-w-[500px] space-y-[18px] text-[20px] leading-[1.5] font-semibold">
                {kidsText.map((paragraph) => (
                  <p key={paragraph[locale]}>{paragraph[locale]}</p>
                ))}
              </div>
              <Link href={`/${locale}/tickets`} className="heading inline-flex min-h-16 items-center bg-white px-[26px] text-[32px] text-black outline-secondary hover:bg-secondary">
                Koupit vstupenku
              </Link>
            </div>
            <div className="w-full min-w-[min(100%,340px)] flex-[0_1_700px] pt-[min(3vw,44px)]">
              <PhotoCarousel photos={kidsPhotos} label={texts.home.kidsPhotos} locale={locale} />
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0">
            <Wave above="transparent" stripes={["dark", "white"]} below="secondary" phase={0.75} />
          </div>
        </section>

        <section className="relative -mt-0.5 bg-secondary text-black">
          <div className="page-width py-[clamp(24px,3vw,40px)]">
            <h2 className="heading mb-[clamp(28px,3.4vw,48px)] text-[clamp(88px,15vw,216px)] leading-[0.82]">
              {texts.tickets.title}
            </h2>
            <TicketList />
          </div>
        </section>
        <Wave above="secondary" stripes={["white", "primary"]} below="dark" phase={0.4} />

        <section
          id="info"
          className="page-width flex scroll-mt-[84px] flex-wrap items-start gap-x-[72px] gap-y-8 pt-[clamp(24px,3vw,40px)] pb-[clamp(48px,7vw,104px)]"
        >
          <h2 className="heading flex-[1_1_320px] text-[clamp(64px,9vw,128px)] leading-[0.86]">
            {texts.home.faq}
          </h2>
          <div className="min-w-0 flex-[2_1_560px]">
            {faq.map(({ question, answer }, index) => (
              <details
                key={question[locale]}
                open={index === 0}
                className="group border-b-2 border-white/28"
              >
                <summary className="heading flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-6 text-[clamp(28px,2.8vw,38px)] [&::-webkit-details-marker]:hidden">
                  {question[locale]}
                  <svg
                    aria-hidden
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    className="flex-none transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
                  >
                    <path d="M14 4v20M4 14h20" />
                  </svg>
                </summary>
                <p className="pr-16 pb-[26px]">{answer[locale]}</p>
              </details>
            ))}
          </div>
        </section>
    </main>
  );
}
