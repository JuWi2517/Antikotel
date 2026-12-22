import { readFileSync } from "node:fs";
import { parse } from "opentype.js";

const file = readFileSync("app/fonts/KanvasRooper-Medium.otf");
const font = parse(new Uint8Array(file).buffer);

/** Width of a text in the heading font, where 1 = the font size. */
export function headingWidth(text: string) {
  return font.getAdvanceWidth(text.toUpperCase(), 1);
}
