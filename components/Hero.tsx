import Image from "next/image";
import Link from "next/link";
import { artwork, info, yearLogo } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { Wave } from "./Wave";

// Sizes are in cqw (percent of the hero width), so the whole picture scales as one piece.
export async function Hero() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <div className="relative overflow-hidden">
      <div className="@container mx-auto max-w-[1560px]">
        <div className="relative h-[69cqw] max-[760px]:h-[850px]">
          <div className="absolute top-[-7cqw] left-[55.5cqw] aspect-square w-[46cqw] rounded-full bg-primary transition-transform duration-1100 ease-rise intro-covering:translate-y-[160%] max-[760px]:top-[352px] max-[760px]:left-[30cqw] max-[760px]:w-[88cqw]" />

          {artwork && (
            <Image
              src={artwork}
              alt=""
              loading="eager"
              className="absolute top-[18.6cqw] left-[53.5cqw] w-[44.5cqw] transition-transform delay-150 duration-1100 ease-rise intro-covering:translate-y-[75%] max-[760px]:top-[398px] max-[760px]:left-[9cqw] max-[760px]:w-[92cqw]"
            />
          )}

          <h1 className="absolute top-[1.6cqw] left-[2.6cqw] w-[84cqw] transition-opacity delay-300 duration-500 intro-covering:opacity-0 max-[760px]:top-4 max-[760px]:left-[2cqw] max-[760px]:w-[95cqw]">
            <Image
              src={yearLogo}
              alt={`${info.edition}. Antikotel`}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 760px) 95vw, 84vw"
              className="w-full"
            />
          </h1>

          <p className="heading absolute top-[35.4cqw] left-[6.6cqw] origin-left rotate-[-6.6deg] text-[6.7cqw] leading-[0.95] transition-opacity delay-500 duration-500 intro-covering:opacity-0 max-[760px]:top-[180px] max-[760px]:left-5 max-[760px]:text-[13cqw]">
            <span className="block text-secondary">{info.place}</span>
            <span className="block text-primary">{info.dates.short[locale]}</span>
          </p>

          <Link
            href={`/${locale}/tickets`}
            className="heading absolute top-[49cqw] left-[6.6cqw] z-2 inline-flex min-h-[clamp(48px,4.5cqw,68px)] items-center bg-white px-[26px] text-[clamp(26px,2.3cqw,34px)] text-black outline-secondary transition-opacity delay-600 duration-500 intro-covering:opacity-0 hover:bg-secondary max-[760px]:top-[306px] max-[760px]:left-5 max-[760px]:min-h-[60px] max-[760px]:text-[32px]"
          >
            {texts.home.buyTickets}
          </Link>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 transition-transform duration-900 ease-rise intro-covering:translate-y-full">
        <Wave
          above="transparent"
          stripes={["secondary", "white", "primary"]}
          below="dark"
          phase={0.62}
          animated
        />
      </div>
    </div>
  );
}
