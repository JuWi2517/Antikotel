import Image from "next/image";
import { BandLabels } from "@/components/BandLabels";
import { Wave } from "@/components/Wave";
import { artwork, bandRows, info } from "@/content";
import { getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/lineup", texts.lineup.title);
}

const isComplete = bandRows.every((row) => row.bands.every((band) => band.name));

export default async function LineupPage() {
  const texts = await getTexts();

  return (
    <main className="relative overflow-hidden">
      <div className="page-width relative pt-page-top pb-[min(17vw,245px)] max-[700px]:pb-[136px]">
        {artwork && (
          <Image
            src={artwork}
            alt=""
            loading="eager"
            className="absolute top-[min(7vw,101px)] left-[min(46.5vw,670px)] w-[min(60vw,864px)] max-w-none max-[700px]:hidden"
          />
        )}
        <div className="relative">
          <h1 className="heading mb-[clamp(24px,3vw,44px)] text-page-title">
            {texts.lineup.title}
          </h1>
                    {!isComplete && (
            <p className="mb-[clamp(24px,3vw,44px)] text-[clamp(19px,1.9vw,27px)] leading-[1.45] font-semibold min-[700px]:max-w-[min(40vw,600px)]">
              {texts.lineup.notComplete}{" "}
              <a href={info.contact.instagram} target="_blank" className="underline hover:text-secondary">
                {texts.home.followUs}
              </a>
            </p>
          )}  
          <BandLabels rows={bandRows} maxFontSize={5.5} wrapOnPhone />
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <Wave
          above="transparent"
          stripes={["primary", "white", "secondary"]}
          below="dark"
          phase={0.88}
        />
      </div>
    </main>
  );
}
