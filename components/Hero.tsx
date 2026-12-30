import Image from "next/image";
import Link from "next/link";
import { artwork, info, yearLogo } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { Wave } from "./Wave";

// Sizes and positions are in cqw (percent of the hero width), so the picture scales as one piece.
// In each className: the phone version, then "sm:" for bigger screens, then the opening animation
// ("intro-covering:" is the state before it starts).
export async function Hero() {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <div className="relative overflow-hidden">
      <div className="@container mx-auto max-w-[1560px]">
        <div className="relative h-[218cqw] sm:h-[69cqw]">
          {/* The red circle behind the singer */}
          <div
            className="
              absolute top-[90cqw] left-[30cqw] aspect-square w-[88cqw] rounded-full bg-primary
              sm:top-[-7cqw] sm:left-[55.5cqw] sm:w-[46cqw]
              transition-transform duration-1100 ease-rise intro-covering:translate-y-[160%]
            "
          />

          {artwork && (
            <Image
              src={artwork}
              alt=""
              loading="eager"
              className="
                absolute top-[102cqw] left-[9cqw] w-[92cqw]
                sm:top-[18.6cqw] sm:left-[53.5cqw] sm:w-[44.5cqw]
                transition-transform delay-150 duration-1100 ease-rise intro-covering:translate-y-[75%]
              "
            />
          )}

          <h1
            className="
              absolute top-[4cqw] left-[2cqw] w-[95cqw]
              sm:top-[1.6cqw] sm:left-[2.6cqw] sm:w-[84cqw]
              transition-opacity delay-300 duration-500 intro-covering:opacity-0
            "
          >
            <Image
              src={yearLogo}
              alt={`${info.edition}. Antikotel`}
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 640px) 95vw, 84vw"
              className="w-full"
            />
          </h1>

          <p
            className="
              heading absolute top-[46cqw] left-[5cqw] origin-left rotate-[-6.6deg] text-[13cqw] leading-[0.95]
              sm:top-[35.4cqw] sm:left-[6.6cqw] sm:text-[6.7cqw]
              transition-opacity delay-500 duration-500 intro-covering:opacity-0
            "
          >
            <span className="block text-secondary">{info.place}</span>
            <span className="block text-primary">{info.dates.short[locale]}</span>
          </p>

          <Link
            href={`/${locale}/tickets`}
            className="
              button absolute top-[78cqw] left-[5cqw] z-2 min-h-15 px-6 text-[32px]
              sm:top-[49cqw] sm:left-[6.6cqw] sm:min-h-[clamp(48px,4.5cqw,68px)] sm:text-[clamp(26px,2.3cqw,34px)]
              transition-opacity delay-600 duration-500 intro-covering:opacity-0
            "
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