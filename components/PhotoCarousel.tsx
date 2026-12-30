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
  const [changeCount, setChangeCount] = useState(0);

  const current = changeCount % photos.length;
  const previous = changeCount > 0 ? (changeCount - 1) % photos.length : null;

  useEffect(() => {
    const prefersLessMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersLessMotion) return;

    const showNextPhoto = () => setChangeCount((count) => count + 1);
    const timer = setInterval(showNextPhoto, secondsPerPhoto * 1000);
    return () => clearInterval(timer);
  }, []);

  // The new photo comes from the right and the previous one leaves to the left.
  function positionOf(index: number) {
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
          sizes="(max-width: 1280px) 100vw, 50vw"
          className={`object-cover transition-transform duration-900 ease-[cubic-bezier(0.6,0,0.2,1)] ${positionOf(index)}`}
        />
      ))}
    </div>
  );
}