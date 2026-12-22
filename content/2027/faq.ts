import type { Question } from "../types";
import { info } from "./info";

export const faq: Question[] = [
  {
    question: { cs: "Kdy a kde to je?", en: "When and where is it?" },
    answer: {
      cs: `${info.dates.long.cs} v lounské Stromovce.`,
      en: `${info.dates.long.en} at Stromovka in Louny, Czech Republic.`,
    },
  },
  {
    question: { cs: "Kolik stojí vstupné?", en: "How much are the tickets?" },
    answer: {
      cs: "Pátek 300 Kč, sobota 350 Kč, oba dny dohromady 450 Kč.",
      en: "Friday 300 Kč, Saturday 350 Kč, both days together 450 Kč.",
    },
  },
  {
    question: { cs: "Kde koupím vstupenky?", en: "Where can I buy tickets?" },
    answer: {
      cs: "[Doplnit podle zvoleného prodeje.]",
      en: "[To be added once ticket sales are decided.]",
    },
  },
  {
    question: { cs: "Můžu vzít děti?", en: "Can I bring my kids?" },
    answer: {
      cs: "Ano, mají tu vlastní program. [Doplnit vstupné pro děti.]",
      en: "Yes, they have their own program. [Add the price for children.]",
    },
  },
  {
    question: { cs: "Jak se tam dostanu?", en: "How do I get there?" },
    answer: {
      cs: "[Doplnit parkování, vlak a autobus.]",
      en: "[Add parking, train and bus.]",
    },
  },
];
