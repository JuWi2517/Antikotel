import { notFound } from "next/navigation";
import { locale } from "next/root-params";
import { cs } from "@/content/texts/cs";
import { en } from "@/content/texts/en";
import type { Locale } from "@/content/types";

const texts = { cs, en };

export const locales = Object.keys(texts) as Locale[];

export async function getLocale(): Promise<Locale> {
  const current = await locale();
  if (current !== "cs" && current !== "en") notFound();
  return current;
}

export async function getTexts() {
  return texts[await getLocale()];
}
