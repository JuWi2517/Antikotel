import { tickets } from "@/content";
import { getLocale } from "@/lib/locale";

export async function TicketList() {
  const locale = await getLocale();
  const bigTextStyle = "heading text-[clamp(46px,6.8vw,98px)] leading-[0.92]";

  return (
    <ul>
      {tickets.map((ticket) => (
        <li
          key={ticket.name[locale]}
          className="flex flex-wrap items-center gap-x-8 gap-y-2.5 border-t-4 border-black py-[clamp(18px,2vw,28px)]"
        >
          <div className="min-w-0 flex-[1_1_300px]">
            <h3 className={bigTextStyle}>{ticket.name[locale]}</h3>
            <p className="mt-1.5 leading-[1.4] font-semibold">{ticket.note[locale]}</p>
          </div>

          <p className={`whitespace-nowrap ${bigTextStyle}`}>{ticket.price}</p>

          <a
            href={ticket.url}
            className={`
              heading flex min-h-15 w-49 items-center justify-center text-[28px] text-white outline-black
              hover:bg-white hover:text-black
              ${ticket.highlighted ? "bg-primary" : "bg-black"}
            `}
          >
            {ticket.buttonText[locale]}
          </a>
        </li>
      ))}
    </ul>
  );
}