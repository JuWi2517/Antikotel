import Image from "next/image";
import { PageLayout } from "@/components/PageLayout";
import { aboutText } from "@/content/about";
import bandsOnStage from "@/content/about/photos/bands-on-stage.jpg";
import eveningConcert from "@/content/about/photos/evening-concert.jpg";
import japaneseGuests from "@/content/about/photos/japanese-guests.jpg";
import singer from "@/content/about/photos/singer.jpg";
import { getLocale, getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/about", texts.about.title);
}

export default async function AboutPage() {
  const locale = await getLocale();
  const texts = await getTexts();
  const { title, photos } = texts.about;
  const { lead, beginnings, guests, community, closing } = aboutText[locale];

  const textAndPhotoStyle = "grid items-start gap-x-16 gap-y-9 lg:grid-cols-2";
  // Next to the text, the photo continues over the gutter to the edge of the page.
  const photoStyle = "aspect-3/2 w-[calc(100%+var(--gutter))] max-w-none object-cover";

  return (
    <PageLayout background="white" waveStripes={["primary", "secondary"]} wavePhase={0.45}>
      <h1 className="heading mb-block text-page-title">{title}</h1>

      {/* On big screens the singer covers the corner of the evening concert. */}
      <div className="relative">
        <Image
          src={eveningConcert}
          alt={photos.eveningConcert}
          loading="eager"
          sizes="(max-width: 768px) 100vw, 76vw"
          className="full-bleed aspect-video object-cover object-[60%_50%] md:w-[calc(76%+var(--gutter))]"
        />
        <Image
          src={singer}
          alt={photos.singer}
          loading="eager"
          sizes="(max-width: 768px) 100vw, 420px"
          className="
            full-bleed mt-2 aspect-3/2 object-cover object-[50%_35%]
            md:absolute md:right-0 md:-bottom-[22%] md:mx-0 md:aspect-3/4 md:w-[31%]
            md:border-t-10 md:border-l-10 md:border-white md:object-[50%_40%]
          "
        />
      </div>

      {/* The texts are in content/about, so their paragraphs and links get their style here. */}
      <div className="mt-16 space-y-16 text-[17px] leading-[1.6] md:text-[19px] [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:hover:text-primary-dark [&_p+p]:mt-5">
        <div className="text-lead md:max-w-[62%]">{lead}</div>

        <div className={textAndPhotoStyle}>
          <div>{beginnings}</div>
          <Image
            src={bandsOnStage}
            alt={photos.bandsOnStage}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`${photoStyle} object-top lg:mt-16`}
          />
        </div>

        <div className={textAndPhotoStyle}>
          <Image
            src={japaneseGuests}
            alt={photos.japaneseGuests}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`${photoStyle} -ml-gutter self-center object-[50%_40%] max-lg:order-last`}
          />
          <div>{guests}</div>
        </div>

        <div className="gap-16 lg:columns-2">{community}</div>

        <div className="max-w-[980px] text-lead">{closing}</div>
      </div>
    </PageLayout>
  );
}