import { Wave } from "@/components/Wave";
import { info } from "@/content";
import { getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/bands", texts.bands.title);
}

const stripStyle = "box-decoration-clone px-[0.14em] pt-[0.13em] pb-[0.11em]";

export default async function BandsPage() {
  const texts = await getTexts();
  const { title, intro, rules, contact, contactMail } = texts.bands;
  const { bandsEmail } = info.contact;
  const { bandsFormUrl } = info.contact;

  return (
    <main>
      <div className="bg-white text-black">
        <div className="page-width pt-page-top pb-[clamp(32px,4vw,56px)] text-[clamp(20px,1.9vw,27px)] leading-[1.45] font-semibold">
          <h1 className="heading text-[clamp(84px,17vw,244px)] leading-[0.86]">{title}</h1>
          <p className="mt-[clamp(28px,3.4vw,48px)] max-w-[860px] text-pretty">{intro}</p>

          <ul className="heading mt-[clamp(28px,3.4vw,48px)] flex flex-col gap-[0.42em] text-[clamp(34px,5vw,72px)] leading-[1.24]">
            <li>
              <span className={`${stripStyle} bg-primary text-white`}>{rules.showUp}</span>
            </li>
            <li>
              <span className={`${stripStyle} bg-secondary`}>{rules.local}</span>
            </li>
            <li>
              <span className={`${stripStyle} bg-dark text-white`}>{rules.ownSongs}</span>
            </li>
          </ul>

          <p className="mt-[clamp(36px,4.4vw,64px)] max-w-[860px] text-pretty">
            {contact}{" "}
            <a
              href={``}
              className="underline decoration-3 underline-offset-6 hover:text-primary-dark"
            >
              {/*{texts.bands.formLink}*/}
            </a>
          </p>

          <p className="mt-[clamp(36px,4.4vw,64px)] max-w-[860px] text-pretty">
            {contactMail}{""}
            <a
              className="underline decoration-3 underline-offset-6 hover:text-primary-dark"
              href={"mailto:${info.contact.bandsEmail}"}
            >
              {info.contact.bandsEmail}
            </a>
            .
          </p>

        </div>
      </div>
      <Wave above="white" stripes={["primary", "secondary"]} below="dark" phase={0.7} />
    </main>
  );
}
