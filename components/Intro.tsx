"use client";

import { logoPath } from "./LogoPath";

// The loading screen of the home page. <html data-intro="…"> goes through three states:
// loading: the logo fills up as the images and fonts arrive
// loaded: the full logo turns white
// flying: the logo flies to the menu and the page appears

export function Intro({ label }: { label: string }) {
  return (
    <>
      <script
        // React warns about scripts rendered in the browser unless they are plain text there.
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `(${runIntro})()` }}
      />

      <div
        role="progressbar"
        aria-label={label}
        className="
          invisible fixed inset-0 z-30 touch-none opacity-0
          transition-[opacity,visibility,background-color] duration-200
          intro-covering:bg-dark intro-playing:visible intro-playing:opacity-100
        "
      >
        {/* It lies exactly over the logo in the menu. While loading it is big and in the middle. */}
        <svg
          viewBox="0 0 2400 882"
          className="
            absolute top-[15.5px] left-gutter w-36
            transition-[top,left,width] duration-800 ease-[cubic-bezier(0.7,0,0.2,1)]
            intro-covering:top-[calc(50%-min(118px,14.7vw))]
            intro-covering:left-[calc(50%-min(320px,40vw))]
            intro-covering:w-[min(640px,80vw)]
          "
        >
          <clipPath id="logo-shape">
            <path d={logoPath} clipRule="evenodd" />
          </clipPath>

          <g clipPath="url(#logo-shape)">
            <rect width="2400" height="882" fill="#3D3D3D" />
            <g transform="translate(0 -80)">
              <Liquid className="fill-secondary" />
            </g>
            <Liquid className="fill-white transition-[fill] duration-300 intro-loading:fill-primary" />
          </g>
        </svg>
      </div>
    </>
  );
}

// A wavy surface that rises from the bottom of the logo to the top as --loaded goes from 0 to 1.
function Liquid({ className }: { className: string }) {
  return (
    <g className="translate-y-[calc(882px-962px*var(--loaded,0))] transition-[translate] duration-500 ease-out">
      <g className="animate-slosh">
        <path d="M0 40q300-80 600 0t600 0t600 0t600 0t600 0t600 0V1100H0Z" className={className} />
      </g>
    </g>
  );
}

// This runs before the page is drawn. It is sent to the browser as text,
// so it can't use anything from outside of the function.
function runIntro() {
  const html = document.documentElement;
  const isHomePage = /^\/\w+\/?$/.test(location.pathname) && !location.hash;
  const prefersLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!isHomePage || prefersLessMotion) return;

  html.dataset.intro = "loading";
  const timer = setInterval(checkProgress, 100);

  function checkProgress() {
    if (document.readyState === "loading") return;

    const loadedShare = getLoadedShare();
    const isEverythingLoaded = document.readyState === "complete" && loadedShare === 1;
    const isTooSlow = performance.now() > 15000;

    if (isEverythingLoaded || isTooSlow) {
      clearInterval(timer);
      finish();
    } else {
      fillLogo(loadedShare * 0.9);
    }
  }

  // Files that failed also count as loaded, otherwise the page would stay covered.
  function getLoadedShare() {
    const images = Array.from(document.images).filter((image) => image.loading !== "lazy");
    const fonts = Array.from(document.fonts).filter((font) => font.status !== "unloaded");

    const loadedImages = images.filter((image) => image.complete);
    const loadedFonts = fonts.filter((font) => font.status !== "loading");

    return (loadedImages.length + loadedFonts.length) / (images.length + fonts.length);
  }

  function fillLogo(share: number) {
    html.style.setProperty("--loaded", String(share));
  }

  function finish() {
    fillLogo(1);
    setTimeout(() => (html.dataset.intro = "loaded"), 500);
    setTimeout(() => (html.dataset.intro = "flying"), 900);
    setTimeout(() => html.removeAttribute("data-intro"), 1700);
  }
}