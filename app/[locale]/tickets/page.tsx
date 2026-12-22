import { TicketList } from "@/components/TicketList";
import { Wave } from "@/components/Wave";
import { getTexts } from "@/lib/locale";
import { pageMetadata } from "@/lib/pageMetadata";

export async function generateMetadata() {
  const texts = await getTexts();
  return pageMetadata("/tickets", texts.tickets.title);
}

export default async function TicketsPage() {
  const texts = await getTexts();

  return (
    <main className="relative bg-secondary text-black">
      <div className="page-width pt-page-top pb-[clamp(136px,18vw,262px)]">
        <h1 className="heading mb-[clamp(28px,3.4vw,48px)] text-page-title">
          {texts.tickets.title}
        </h1>
        <TicketList />
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <Wave above="transparent" stripes={["white", "primary"]} below="dark" phase={0.88} />
      </div>
    </main>
  );
}
