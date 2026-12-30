import Image from "next/image";
import { PageLayout } from "@/components/PageLayout";
import { info, partners, partnersContact, partnersIntro } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/partners", texts.nav.partners);
}

export default async function PartnersPage() {
  const locale = await getLocale();
  const texts = await getTexts();
  const { email } = info.contact;

  return (
    <PageLayout background="white" waveStripes={["secondary", "primary"]} wavePhase={0.55}>
      <h1 className="heading text-page-title">{texts.nav.partners}</h1>
      <p className="mt-block max-w-[860px] text-lead">{partnersIntro[locale]}</p>

      <ul className="mt-block grid grid-cols-2 gap-[clamp(12px,2vw,28px)] md:grid-cols-4">
        {partners.map((partner) => (
          <li key={partner.name} className="group">
            <a
              href={partner.url}
              target="_blank"
              className="flex aspect-3/2 items-center justify-center border-4 border-black p-[8%] transition-transform duration-200 group-hover:-rotate-2"
            >
              {partner.logo ? (
                <Image
                  src={partner.logo}
                  alt={partner.name}
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="size-full object-contain"
                />
              ) : (
                <span className="heading text-center text-[clamp(24px,3.6vw,52px)]">
                  {partner.name}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-block max-w-[860px] text-lead">
        {partnersContact[locale]}{" "}
        <a href={`mailto:${email}`} className="text-link">
          {email}
        </a>
        .
      </p>
    </PageLayout>
  );
}