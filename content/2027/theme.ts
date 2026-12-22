import type { StaticImageData } from "next/image";
import logoWithNumber from "./images/logo.png";
import singer from "./images/singer.svg";

// Text is white on primary and dark, black on secondary.
export const colors = {
  primary: "#E52828",
  secondary: "#F3AEC0",
  dark: "#1C1C1C",
};

export const yearLogo = logoWithNumber;

// Use null in a year without an illustration.
export const artwork: StaticImageData | null = singer;
