import type { Ticket } from "../types";

export const tickets: Ticket[] = [
  {
    name: { cs: "Pátek", en: "Friday" },
    note: { cs: "28. května", en: "28 May" },
    price: "300 Kč",
    buttonText: { cs: "Koupit pátek", en: "Buy Friday" },
    url: "#",
  },
  {
    name: { cs: "Sobota", en: "Saturday" },
    note: { cs: "29. května", en: "29 May" },
    price: "350 Kč",
    buttonText: { cs: "Koupit sobotu", en: "Buy Saturday" },
    url: "#",
  },
  {
    name: { cs: "Pátek a sobota", en: "Friday and Saturday" },
    note: { cs: "28. a 29. května", en: "28 and 29 May" },
    price: "450 Kč",
    buttonText: { cs: "Koupit oba dny", en: "Buy both days" },
    url: "#",
    highlighted: true,
  },
];
