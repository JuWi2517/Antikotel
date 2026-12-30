import type { Metadata } from "next";
import { getLocale } from "./locale";

export async function pageMetadata(path: string, title?: string): Promise<Metadata> {
  const locale = await getLocale();

  return {
    ...(title && { title }),
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { cs: `/cs${path}`, en: `/en${path}` },
    },
  };
}
