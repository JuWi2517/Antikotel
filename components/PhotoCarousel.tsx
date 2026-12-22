"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Locale, Photo } from "@/content/types";

type PhotoCarouselProps = {
  photos: Photo[];
  label: string;
  locale: Locale;
};

const secondsPerPhoto = 4.5;

export function PhotoCarousel({ photos, label, locale }: PhotoCarouselProps) {
  const [step, setStep] = useState(0);
  const current = step % photos.length;
  const previous = step === 0 ? null : (step - 1) % photos.length;

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => setStep((step) => step + 1), secondsPerPhoto * 1000);
    return () => clearInterval(timer);
  }, []);

  // The new photo comes from the right and the previous one leaves to the left.
  function position(index: number) {
    if (index === current) return "translate-x-0";
    if (index === previous) return "-translate-x-full";
    return "translate-x-full transition-none";
  }

  return (
    <div role="group" aria-label={label} className="relative aspect-6/5 overflow-hidden">
      {photos.map((photo, index) => (
        <Image
          key={index}
          src={photo.image}
          alt={photo.alt[locale]}
          fill
          sizes="(max-width: 760px) 100vw, 700px"
          className={`object-cover transition-transform duration-900 ease-[cubic-bezier(0.6,0,0.2,1)] ${position(index)}`}
        />
      ))}
    </div>
  );
}
