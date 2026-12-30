import type { StaticImageData } from "next/image";

export type Locale = "cs" | "en";
export type Localized = Record<Locale, string>;

export type LabelColor = "primary" | "secondary" | "white" | "black";

export type Band = {
  name: string;
  color: LabelColor;
  /** Moves the label down (or up when negative). 1 = the height of the letters. */
  shift?: number;
  /** Only for a blank label (name: ""). 1 = the height of the letters. */
  width?: number;
    url?: string;
};

export type BandRow = {
  /** Empty space before the first label. 1 = the height of the letters. */
  indent: number;
  bands: Band[];
};

export type Slot = {
  from: string;
  to: string;
  name: string | Localized;
  genre?: string;
};

export type Stage = {
  name: Localized;
  /** The program page is white, so a white stage would not be visible. */
  color: Exclude<LabelColor, "white">;
};

export type ProgramDay = {
  label: Localized;
  stages: (Stage & { slots: Slot[] })[];
  date: string;
};

export type Ticket = {
  name: Localized;
  note: Localized;
  price: string;
  buttonText: Localized;
  url: string;
  highlighted?: boolean;
};

export type Photo = {
  image: StaticImageData;
  alt: Localized;
};

export type Question = {
  question: Localized;
  answer: Localized;
};
