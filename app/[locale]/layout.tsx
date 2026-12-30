import type { Metadata, Viewport } from "next";
import { Montserrat_Alternates } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { colors, info } from "@/content";
import { getLocale, getTexts, locales } from "@/lib/locale";
import { Intro } from "@/components/Intro";
import "../globals.css";

const kanvas = localFont({
  src: "../fonts/KanvasRooper-Medium.otf",
  variable: "--font-kanvas",
});

const montserrat = Montserrat_Alternates({
  weight: ["500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const texts = await getTexts();

  return {
    metadataBase: new URL("https://www.antikotel.cz"),
    title: {
      default: `Antikotel ${info.year} | Festival ${info.place}`,
      template: `%s | Antikotel ${info.year}`,
    },
    description: texts.siteDescription,
  };
}

export const viewport: Viewport = {
  themeColor: colors.dark,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getLocale();
  const texts = await getTexts();

  return (
    <html
      lang={locale}
      className={`${kanvas.variable} ${montserrat.variable}`}
      style={
        {
          "--primary": colors.primary,
          "--secondary": colors.secondary,
          "--dark": colors.dark,
        } as React.CSSProperties
      }
      suppressHydrationWarning
    >
      <body>
        <Intro label={texts.home.loading} />
        <Nav locale={locale} texts={texts.nav} />
        {/* Until the heading font loads, long words are wider than a phone. The clip hides that. */}
        <div className="overflow-x-clip">
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
