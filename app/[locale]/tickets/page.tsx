import { PageLayout } from "@/components/PageLayout";
import { TicketList } from "@/components/TicketList";
import { getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/tickets", texts.tickets.title);
}

export default async function TicketsPage() {
  const texts = await getTexts();

  return (
    <PageLayout background="secondary" waveStripes={["white", "primary"]} wavePhase={0.88}>
      <h1 className="heading mb-block text-page-title">{texts.tickets.title}</h1>
      <TicketList />
    </PageLayout>
  );
}