import Image from "next/image";
import { Wave } from "@/components/Wave";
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
    <main>
      <div className="bg-white text-black">
        <div className="page-width pt-page-top pb-[clamp(32px,4vw,56px)] text-[clamp(20px,1.9vw,27px)] leading-[1.45] font-semibold">
          <h1 className="heading text-page-title">{texts.nav.partners}</h1>
          <p className="mt-[clamp(28px,3.4vw,48px)] max-w-[860px]">{partnersIntro[locale]}</p>

          <ul className="mt-[clamp(28px,3.4vw,48px)] grid grid-cols-2 gap-[clamp(12px,2vw,28px)] min-[760px]:grid-cols-4">
            {partners.map((partner) => (
              <li key={partner.name} className="group">
                <a
                  href={partner.url}
                  target="_blank"
                  className="flex aspect-3/2 items-center justify-center border-4 border-black bg-white p-[8%] transition-transform duration-200 group-hover:-rotate-2"
                >
                  {partner.logo ? (
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      sizes="(max-width: 760px) 50vw, 25vw"
                      className="size-full object-contain"
                    />
                  ) : (
                    <span className="heading text-center text-[clamp(24px,3.6vw,52px)] leading-[0.95]">
                      {partner.name}
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-[clamp(36px,4.4vw,64px)] max-w-[860px]">
            {partnersContact[locale]}{" "}
            <a
              href={`mailto:${email}`}
              className="underline decoration-3 underline-offset-6 hover:text-primary-dark"
            >
              {email}
            </a>
            .
          </p>
        </div>
      </div>
      <Wave above="white" stripes={["secondary", "primary"]} below="dark" phase={0.55} />
    </main>
  );
}