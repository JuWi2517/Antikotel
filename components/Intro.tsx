"use client";

import { logoPath } from "./LogoPath";

// The loading screen of the home page. <html data-intro="…"> goes through three states:
// loading: the logo fills up as the images and fonts arrive
// loaded: the full logo turns white
// flying: the logo flies to the menu and the page appears
//
// This function runs before the first paint and is sent to the browser as text,
// so it can't use anything from outside.
function runIntro() {
  const isHomePage = /^\/\w+\/?$/.test(location.pathname) && !location.hash;
  if (!isHomePage || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const html = document.documentElement;
  html.dataset.intro = "loading";

  const timer = setInterval(() => {
    if (document.readyState === "loading") return;

    const images = Array.from(document.images).filter((image) => image.loading !== "lazy");
    const fonts = Array.from(document.fonts).filter((font) => font.status !== "unloaded");
    // Files that failed also count as finished, otherwise the page would stay covered.
    const finishedCount =
      images.filter((image) => image.complete).length +
      fonts.filter((font) => font.status !== "loading").length;
    const loadedShare = finishedCount / (images.length + fonts.length);
    const isEverythingLoaded = document.readyState === "complete" && loadedShare === 1;
    const isTooSlow = performance.now() > 15000;

    if (isEverythingLoaded || isTooSlow) {
      clearInterval(timer);
      html.style.setProperty("--loaded", "1");
      setTimeout(() => (html.dataset.intro = "loaded"), 500);
      setTimeout(() => (html.dataset.intro = "flying"), 900);
      setTimeout(() => html.removeAttribute("data-intro"), 1700);
    } else {
      html.style.setProperty("--loaded", `${loadedShare * 0.9}`);
    }
  }, 100);
}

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
        className="invisible fixed inset-0 z-30 touch-none opacity-0 transition-[opacity,visibility,background-color] duration-200 intro-covering:bg-dark intro-playing:visible intro-playing:opacity-100"
      >
        <svg
          viewBox="0 0 2400 882"
          className="absolute top-[15.5px] left-gutter w-36 transition-[top,left,width] duration-800 ease-[cubic-bezier(0.7,0,0.2,1)] intro-covering:top-[calc(50%-min(118px,14.7vw))] intro-covering:left-[calc(50%-min(320px,40vw))] intro-covering:w-[min(640px,80vw)]"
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

function Liquid({ className }: { className: string }) {
  return (
    <g className="translate-y-[calc(882px-962px*var(--loaded,0))] transition-[translate] duration-500 ease-out">
      <g className="animate-slosh">
        <path d="M0 40q300-80 600 0t600 0t600 0t600 0t600 0t600 0V1100H0Z" className={className} />
      </g>
    </g>
  );
}