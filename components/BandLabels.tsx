import type { Band, BandRow } from "@/content/types";
import { headingWidth } from "@/lib/headingWidth";
import { labelColors } from "@/lib/labelColors";

type BandLabelsProps = {
  rows: BandRow[];
  /** In percent of the available width. Without it the widest row fills the whole width. */
  maxFontSize?: number;
  /** On phones the labels become bigger and follow each other instead of keeping their rows. */
  wrapOnPhone?: boolean;
};

// Everything is in multiples of the font size (em), so the labels look the same at any size.
const gap = 0.2;
const labelPadding = 0.12;
const defaultBlankWidth = 3;

export function BandLabels({ rows, maxFontSize = 100, wrapOnPhone = false }: BandLabelsProps) {
  const widestRow = Math.max(...rows.map(rowWidth));
  const fontSize = Math.min(100 / widestRow, maxFontSize);

  // The "!" is there because the font size below is set by the style attribute.
  const wrappedList =
    "max-md:flex-row max-md:flex-wrap max-md:gap-x-[0.2em] max-md:text-[10.2cqw]! max-md:whitespace-normal";
  const wrappedRow = "max-md:contents";

  return (
    <div className="@container">
      <div
        className={`heading flex flex-col gap-[0.25em] leading-[0.83] whitespace-nowrap ${wrapOnPhone ? wrappedList : ""}`}
        style={{ fontSize: `${fontSize}cqw` }}
      >
        {rows.map((row, rowIndex) => (
          <ul
            key={rowIndex}
            className={`flex ${wrapOnPhone ? wrappedRow : ""}`}
            style={{ gap: `${gap}em`, marginLeft: `${row.indent}em` }}
          >
            {row.bands.map((band, bandIndex) => (
              <BandLabel key={bandIndex} band={band} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function BandLabel({ band }: { band: Band }) {
  const colors = labelColors[band.color];
  const transform = `translateY(${band.shift ?? 0}em)`;

  if (!band.name) {
    return (
      <li
        aria-hidden
        className={`h-[1.15em] ${colors}`}
        style={{ transform, width: `${labelWidth(band)}em` }}
      />
    );
  }

  return (
    <li className="group" style={{ transform }}>
      <a
        href={band.url}
        target="_blank"
        className={`block pt-[0.17em] pb-[0.15em] outline-white transition-transform duration-200 ${colors} ${band.url ? "group-hover:-rotate-2" : ""}`}
        style={{ paddingInline: `${labelPadding}em` }}
      >
        {band.name}
      </a>
    </li>
  );
}

function rowWidth(row: BandRow) {
  const labels = row.bands.reduce((total, band) => total + labelWidth(band), 0);
  const gaps = gap * (row.bands.length - 1);
  return row.indent + labels + gaps;
}

function labelWidth(band: Band) {
  if (!band.name) return band.width ?? defaultBlankWidth;
  return headingWidth(band.name) + 2 * labelPadding;
}