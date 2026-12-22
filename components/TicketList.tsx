import { tickets } from "@/content";
import { getLocale } from "@/lib/locale";

export async function TicketList() {
  const locale = await getLocale();

  return (
    <ul className="@container">
      {tickets.map((ticket) => (
        <li
          key={ticket.name[locale]}
          className="flex flex-wrap items-center gap-x-8 gap-y-2.5 border-t-4 border-black py-[clamp(18px,2.2cqw,28px)]"
        >
          <div className="min-w-0 flex-[1_1_300px]">
            <h3 className="heading text-[clamp(46px,7.4cqw,98px)] leading-[0.92]">
              {ticket.name[locale]}
            </h3>
            <p className="mt-1.5 leading-[1.4] font-semibold">{ticket.note[locale]}</p>
          </div>
          <p className="heading text-[clamp(46px,7.4cqw,98px)] leading-[0.92] whitespace-nowrap">
            {ticket.price}
          </p>
          <a
            href={ticket.url}
            className={`heading flex min-h-[60px] w-[196px] items-center justify-center text-[28px] text-white hover:bg-white hover:text-black ${
              ticket.highlighted ? "bg-primary" : "bg-black"
            } outline-black`}
          >
            {ticket.buttonText[locale]}
          </a>
        </li>
      ))}
    </ul>
  );
}
