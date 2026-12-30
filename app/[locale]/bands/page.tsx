import { PageLayout } from "@/components/PageLayout";
import { info } from "@/content";
import { getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/bands", texts.bands.title);
}

export default async function BandsPage() {
  const texts = await getTexts();
  const { title, intro, rules, contact, formLink, contactMail } = texts.bands;
  const { bandsEmail, bandsFormUrl } = info.contact;

  const ruleStyle = "box-decoration-clone px-[0.14em] pt-[0.13em] pb-[0.11em]";

  return (
    <PageLayout background="white" waveStripes={["primary", "secondary"]} wavePhase={0.7}>
      <h1 className="heading text-page-title">{title}</h1>

      <p className="mt-block max-w-[860px] text-lead text-pretty">{intro}</p>

      <ul className="heading mt-block space-y-[0.42em] text-[clamp(34px,5vw,72px)] leading-[1.24]">
        <li>
          <span className={`bg-primary text-white ${ruleStyle}`}>{rules.stageplan}</span>
        </li>
        <li>
          <span className={`bg-secondary ${ruleStyle}`}>{rules.ownInstruments}</span>
        </li>
        <li>
          <span className={`bg-dark text-white ${ruleStyle}`}>{rules.ownSongs}</span>
        </li>
      </ul>

      <div className="mt-block max-w-[860px] space-y-block text-lead text-pretty">
        <p>
          {contact}{" "}
          {bandsFormUrl && (
            <a href={bandsFormUrl} className="text-link">
              {formLink}
            </a>
          )}
        </p>
        <p>
          {contactMail}
          <a href={`mailto:${bandsEmail}`} className="text-link">
            {bandsEmail}
          </a>
          .
        </p>
      </div>
    </PageLayout>
  );
}