import Image from "next/image";
import { info, yearLogo } from "@/content";
import { getLocale, getTexts } from "@/lib/locale";

export async function Footer() {
  const locale = await getLocale();
  const texts = await getTexts();
  const { email, phone, instagram, facebook } = info.contact;

  const linkStyle = "underline underline-offset-4 hover:text-secondary";

  return (
    <footer className="page-width pt-[clamp(40px,5vw,72px)] pb-9 text-[17px] leading-[1.6]">
      <div className="flex flex-wrap items-end gap-x-18 gap-y-10">
        <div className="min-w-0 flex-[1_1_520px]">
          <Image
            src={yearLogo}
            alt={`${info.edition}. Antikotel`}
            sizes="620px"
            className="-ml-2 w-[min(100%,620px)]"
          />
          <p className="heading mt-5 text-[clamp(30px,3.2vw,44px)] text-secondary">
            {info.dates.long[locale]}, {info.place}
          </p>
        </div>

        <div className="flex-[1_1_200px]">
          <h2 className="heading mb-2 text-[30px]">{texts.footer.contact}</h2>
          <ul>
            <li>
              <a href={`mailto:${email}`} className={linkStyle}>
                {email}
              </a>
            </li>
            <li>{phone}</li>
            <li>
              <a href={instagram} className={linkStyle}>
                Instagram
              </a>
            </li>
            <li>
              <a href={facebook} className={linkStyle}>
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14 flex flex-wrap gap-x-7 gap-y-1 text-[15px]">
        <p className="mr-auto">{texts.footer.note}</p>
        <a href={info.termsUrl} className={linkStyle}>
          {texts.footer.terms}
        </a>
        <a href={info.privacyUrl} className={linkStyle}>
          {texts.footer.privacy}
        </a>
      </div>
    </footer>
  );
}