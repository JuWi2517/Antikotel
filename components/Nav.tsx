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

const pages = ["lineup", "program", "about", "bands", "partners"] as const;

export function Nav({ locale, texts }: NavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);


  const isHomePage = pathname === `/${locale}`;
  const otherLocale = locale === "cs" ? "en" : "cs";
  const pathInOtherLanguage = pathname.replace(`/${locale}`, `/${otherLocale}`);

  // Tells screen readers which page is open. The styles use it too (aria-[current=page]).
  const ariaCurrent = (path: string) => (pathname === path ? "page" : undefined);

  // "max-lg:" is the menu on phones and tablets, which opens with the button.
  const linkStyle = `
    flex min-h-12 items-center hover:text-secondary aria-[current=page]:text-secondary
    max-lg:min-h-15 max-lg:justify-end max-lg:border-b-4 max-lg:border-black max-lg:text-[50px] max-lg:text-black!
  `;

  return (
    <header
      className="sticky top-0 z-20 bg-dark transition-opacity duration-300 intro-playing:opacity-0"
      onKeyDown={(event) => event.key === "Escape" && closeMenu()}
    >
      <nav
        aria-label={texts.label}
        className="flex h-21 items-center justify-between gap-6 px-gutter"
      >
        <Link href={`/${locale}`} aria-label={texts.home} onClick={closeMenu}>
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
          onClick={closeMenu}
          className={`
            heading flex items-center gap-[clamp(20px,2.4vw,36px)] text-[27px] tracking-[0.02em]
            max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100dvh-84px)] max-lg:overflow-y-auto
            max-lg:flex-col max-lg:items-stretch max-lg:gap-0 max-lg:bg-secondary max-lg:px-5 max-lg:pt-3 max-lg:pb-5
            ${isOpen ? "" : "max-lg:hidden"}
          `}
        >
          {!isHomePage && (
            <Link href={`/${locale}`} className={linkStyle}>
              {texts.home}
            </Link>
          )}
          {pages.map((page) => {
            const path = `/${locale}/${page}`;

            return (
              <Link key={page} href={path} aria-current={ariaCurrent(path)} className={linkStyle}>
                {texts[page]}
              </Link>
            );
          })}

          <Link
            href={pathInOtherLanguage}
            lang={otherLocale}
            aria-label={texts.otherLanguage}
            className={linkStyle}
          >
            {otherLocale}
          </Link>

          <Link
            href={`/${locale}/tickets`}
            aria-current={ariaCurrent(`/${locale}/tickets`)}
            className="
              button min-h-12 px-4.5
              max-lg:mt-4 max-lg:min-h-15 max-lg:justify-center max-lg:text-[40px] max-lg:outline-black
            "
          >
            {texts.tickets}
          </Link>
        </div>

        <button
          type="button"
          aria-label={texts.openMenu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
          className="button size-12 cursor-pointer justify-center lg:hidden"
        >
          <MenuIcon />
        </button>
      </nav>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 28 28"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      className="size-7"
    >
      <path d="M4 7h20M4 14h20M4 21h20" />
    </svg>
  );
}