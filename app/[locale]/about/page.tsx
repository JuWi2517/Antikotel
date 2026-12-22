import Image from "next/image";
import { Wave } from "@/components/Wave";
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

const rowStyle =
  "flex items-start justify-between gap-16 max-[1040px]:mt-12 max-[1040px]:flex-col max-[1040px]:gap-9";
const textStyle =
  "max-w-[640px] flex-[0_1_640px] max-[1040px]:max-w-[680px] max-[1040px]:flex-none";
const paragraphStyle = "[&_p]:mb-5 max-[480px]:[&_p]:mb-[18px]";
const leadStyle =
  "text-[clamp(20px,1.8vw,26px)] leading-[1.45] font-semibold max-[480px]:text-[19px]";
const sidePhotoStyle =
  "aspect-3/2 w-[calc(47%+var(--gutter))] flex-none object-cover max-[1040px]:w-[calc(88%+20px)] max-[1040px]:max-w-[760px]";

export default async function AboutPage() {
  const locale = await getLocale();
  const texts = await getTexts();
  const { title, photos } = texts.about;
  const { lead, beginnings, guests, community, closing } = aboutText[locale];

  return (
    <main className="overflow-hidden">
      <div className="bg-white text-black">
        <div className="page-width pt-page-top pb-[clamp(32px,4vw,56px)] text-[19px] leading-[1.6] max-[480px]:text-[17px] max-[480px]:leading-[1.55] [&_a]:underline [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a]:hover:text-primary-dark">
          <h1 className="heading mb-[clamp(28px,3.2vw,46px)] text-page-title">{title}</h1>

          <div className="relative">
            <Image
              src={eveningConcert}
              alt={photos.eveningConcert}
              loading="eager"
              sizes="(max-width: 821px) 100vw, 76vw"
              className="-ml-gutter aspect-video w-[calc(76%+var(--gutter))] max-w-none object-cover object-[60%_50%] max-[821px]:w-[calc(100%+2*var(--gutter))]"
            />
            <Image
              src={singer}
              alt={photos.singer}
              loading="eager"
              sizes="(max-width: 821px) 100vw, 420px"
              className="absolute right-0 -bottom-[170px] box-content aspect-3/4 w-[30%] border-t-10 border-l-10 border-white object-cover object-[50%_40%] max-[821px]:static max-[821px]:-mx-gutter max-[821px]:mt-2 max-[821px]:aspect-3/2 max-[821px]:w-[calc(100%+2*var(--gutter))] max-[821px]:max-w-none max-[821px]:border-0 max-[821px]:object-[50%_35%]"
            />
          </div>

          <div
            className={`${leadStyle} mt-16 max-w-[min(64%,820px)] max-[1040px]:mt-12 max-[1040px]:max-w-[62%] max-[821px]:max-w-[680px]`}
          >
            {lead}
          </div>

          <div className={`${rowStyle} mt-22`}>
            <div className={`${textStyle} ${paragraphStyle}`}>{beginnings}</div>
            <Image
              src={bandsOnStage}
              alt={photos.bandsOnStage}
              sizes="(max-width: 1040px) 90vw, 50vw"
              className={`${sidePhotoStyle} -mr-gutter mt-16 object-top max-[1040px]:mt-0 max-[1040px]:ml-auto`}
            />
          </div>

          <div className={`${rowStyle} mt-18`}>
            <Image
              src={japaneseGuests}
              alt={photos.japaneseGuests}
              sizes="(max-width: 1040px) 90vw, 50vw"
              className={`${sidePhotoStyle} -ml-gutter self-center object-[50%_40%] max-[1040px]:order-2 max-[1040px]:self-start`}
            />
            <div className={`${textStyle} ${paragraphStyle}`}>{guests}</div>
          </div>

          <div
            className={`${paragraphStyle} mt-22 columns-2 gap-16 max-[1040px]:mt-10 max-[1040px]:max-w-[680px] max-[1040px]:columns-1`}
          >
            {community}
          </div>

          <div className={`${leadStyle} mt-14 max-w-[980px]`}>{closing}</div>
        </div>
      </div>
      <Wave above="white" stripes={["primary", "secondary"]} below="dark" phase={0.45} />
    </main>
  );
}
