"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Texts } from "@/content/texts/cs";
import type { Locale } from "@/content/types";

type NavProps = {
  locale: Locale;
  texts: Texts["nav"];
};

export function Nav({ locale, texts }: NavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const otherLocale = locale === "cs" ? "en" : "cs";
  const otherLanguagePath = pathname.replace(`/${locale}`, `/${otherLocale}`);
  const ticketsPath = `/${locale}/tickets`;

  const links = [
    { href: `/${locale}/lineup`, label: texts.lineup },
    { href: `/${locale}/program`, label: texts.program },
    { href: `/${locale}/about`, label: texts.about },
    { href: `/${locale}/bands`, label: texts.bands },
    { href: `/${locale}/partners`, label: texts.partners },
  ];

const linkStyle =
  "flex min-h-12 items-center hover:text-secondary aria-[current=page]:text-secondary max-nav:min-h-15 max-nav:justify-end max-nav:border-b-4 max-nav:border-black max-nav:text-[50px] max-nav:text-black!";
const mobileMenuStyle =
  "max-nav:absolute max-nav:inset-x-0 max-nav:top-full max-nav:max-h-[calc(100dvh-84px)] max-nav:flex-col max-nav:items-stretch max-nav:gap-0 max-nav:overflow-y-auto max-nav:bg-secondary max-nav:px-5 max-nav:pt-3 max-nav:pb-5";

  return (
    <header
      className="sticky top-0 z-20 bg-dark transition-opacity duration-300 intro-playing:opacity-0"
      onKeyDown={(event) => event.key === "Escape" && setIsOpen(false)}
    >
      <nav
        aria-label={texts.label}
        className="flex h-[84px] items-center justify-between gap-6 px-gutter"
      >
        <Link href={`/${locale}`} aria-label={texts.home} onClick={() => setIsOpen(false)}>
          <Image
            src="/logo.png"
            alt="Antikotel"
            width={144}
            height={53}
            unoptimized
            loading="eager"
          />
        </Link>

        <div
          className={`heading items-center gap-[clamp(20px,2.4vw,36px)] text-[27px] tracking-[0.02em] nav:flex ${mobileMenuStyle} ${
            isOpen ? "flex" : "hidden"
          }`}
          onClick={() => setIsOpen(false)}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={linkStyle}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={otherLanguagePath}
            lang={otherLocale}
            aria-label={texts.otherLanguage}
            className={linkStyle}
          >
            {otherLocale}
          </Link>
          <Link
            href={ticketsPath}
            aria-current={pathname === ticketsPath ? "page" : undefined}
            className="flex min-h-12 items-center bg-white px-[18px] text-black outline-secondary hover:bg-secondary max-nav:mt-4 max-nav:min-h-15 max-nav:justify-center max-nav:text-[40px] max-nav:outline-black aria-[current=page]:bg-secondary"
          >
            {texts.tickets}
          </Link>
        </div>

        <button
          type="button"
          aria-label={texts.openMenu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="flex size-12 cursor-pointer items-center justify-center bg-white text-black outline-secondary nav:hidden"
        >
          <svg
            aria-hidden
            width="28"
            height="28"
            viewBox="0 0 28 28"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          >
            <path d="M4 7h20M4 14h20M4 21h20" />
          </svg>
        </button>
      </nav>
    </header>
  );
}
