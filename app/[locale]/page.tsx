import Link from "next/link";
import { BandLabels } from "@/components/BandLabels";
import { Hero } from "@/components/Hero";
import { PhotoCarousel } from "@/components/PhotoCarousel";
import { TicketList } from "@/components/TicketList";
import { Wave } from "@/components/Wave";
import { bandRows, faq, info, kidsPhotos, kidsText } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export function generateMetadata() {
  return pageMetadata("");
}

export default function HomePage() {
  return (
    <main>
      <Hero />
      <LineupSection />
      <Wave above="dark" stripes={["white", "secondary"]} below="primary" phase={0.2} />
      <KidsSection />
      <Wave above="primary" stripes={["dark", "white"]} below="secondary" phase={0.75} />
      <TicketsSection />
      <Wave above="secondary" stripes={["white", "primary"]} below="dark" phase={0.4} />
      <FaqSection />
    </main>
  );
}

async function LineupSection() {
  const locale = await getLocale();
  const texts = await getTexts();

  const firstRows = bandRows.slice(0, 3);
  const hasBands = firstRows.some((row) => row.bands.some((band) => band.name));

  const sectionStyle = "page-width flex flex-col items-center gap-block py-6";
  const buttonStyle =
    "button min-h-[clamp(72px,7vw,104px)] px-[clamp(28px,3vw,44px)] text-[clamp(38px,4vw,58px)]";

  if (!hasBands) {
    return (
      <section className={sectionStyle}>
        <h2 className="heading flex flex-col items-center py-[2vw] leading-[0.83] whitespace-nowrap">
          <span className="-rotate-2 bg-white px-[0.12em] pt-[0.16em] pb-[0.1em] text-[min(36vw,290px)] text-black">
            Line-up
          </span>
          <span className="-mt-[0.16em] ml-[min(12vw,1.5em)] rotate-2 bg-primary px-[0.14em] pt-[0.17em] pb-[0.12em] text-[min(23vw,180px)]">
            {texts.home.soon}
          </span>
        </h2>
        <a href={info.contact.instagram} className={buttonStyle}>
          {texts.home.followUs}
        </a>
      </section>
    );
  }

  return (
    <section className={sectionStyle}>
      <h2 className="heading text-section-title">Line-up</h2>
      <div className="w-full">
        <BandLabels rows={firstRows} />
      </div>
      <Link href={`/${locale}/lineup`} className={buttonStyle}>
        {texts.home.fullLineup}
      </Link>
    </section>
  );
}

async function KidsSection() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <section className="bg-primary">
      <div className="page-width grid items-start gap-x-14 gap-y-10 py-block xl:grid-cols-2">
        <div>
          <h2 className="heading text-section-title">{texts.home.kids}</h2>
          <div className="my-8 max-w-[500px] space-y-4 text-[20px] leading-normal font-semibold">
            {kidsText.map((paragraph) => (
              <p key={paragraph[locale]}>{paragraph[locale]}</p>
            ))}
          </div>
          <Link href={`/${locale}/tickets`} className="button min-h-16 px-6 text-[32px]">
            {texts.home.buyTickets}
          </Link>
        </div>

        <PhotoCarousel photos={kidsPhotos} label={texts.home.kidsPhotos} locale={locale} />
      </div>
    </section>
  );
}

async function TicketsSection() {
  const texts = await getTexts();

  return (
    <section className="bg-secondary text-black">
      <div className="page-width py-8">
        <h2 className="heading mb-block text-section-title">{texts.tickets.title}</h2>
        <TicketList />
      </div>
    </section>
  );
}

async function FaqSection() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <section
      id="info"
      className="page-width grid scroll-mt-21 items-start gap-x-18 gap-y-8 pt-8 pb-[clamp(48px,7vw,104px)] lg:grid-cols-[1fr_2fr]"
    >
      <h2 className="heading text-[clamp(64px,9vw,128px)] leading-[0.86]">{texts.home.faq}</h2>

      <div>
        {faq.map(({ question, answer }, index) => (
          <details
            key={question[locale]}
            open={index === 0}
            className="group border-b-2 border-white/28"
          >
            <summary className="heading flex min-h-19 cursor-pointer list-none items-center justify-between gap-6 text-[clamp(28px,2.8vw,38px)] [&::-webkit-details-marker]:hidden">
              {question[locale]}
              <PlusIcon />
            </summary>
            <p className="pr-16 pb-6">{answer[locale]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

// Turns into a cross when its question is open.
function PlusIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      className="size-7 flex-none transition-transform duration-200 group-open:rotate-45 motion-reduce:transition-none"
    >
      <path d="M14 4v20M4 14h20" />
    </svg>
  );
}