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

// Both in multiples of the font size.
const gap = 0.2;
const labelPadding = 0.12;

const wrappedListStyle =
  "@max-[640px]:flex-row @max-[640px]:flex-wrap @max-[640px]:gap-x-[0.2em] @max-[640px]:gap-y-[0.24em] @max-[640px]:text-[10.2cqw]";

function labelWidth(band: Band) {
  return band.name ? headingWidth(band.name) + 2 * labelPadding : (band.width ?? 3);
}

function rowWidth({ indent, bands }: BandRow) {
  const labels = bands.map(labelWidth);
  const gaps = (bands.length - 1) * gap;
  return indent + gaps + labels.reduce((sum, width) => sum + width, 0);
}

export function BandLabels({ rows, maxFontSize = 100, wrapOnPhone = false }: BandLabelsProps) {
  const widestRow = Math.max(...rows.map(rowWidth));
  const fontSize = Math.min(99.6 / widestRow, maxFontSize);

  return (
    <div className="@container">
      <div
        className={`heading flex flex-col gap-[0.25em] text-(length:--label-size) leading-[0.83] ${wrapOnPhone ? wrappedListStyle : ""}`}
        style={{ "--label-size": `${fontSize.toFixed(2)}cqw` } as React.CSSProperties}
      >
        {rows.map((row, rowIndex) => (
          <ul
            key={rowIndex}
            className={`flex ${wrapOnPhone ? "@max-[640px]:contents" : ""}`}
            style={{ gap: `${gap}em`, marginLeft: `${row.indent}em` }}
          >
            {row.bands.map((band, bandIndex) => (
              <li
                key={bandIndex}
                className={`group ${wrapOnPhone ? "@min-[640px]:whitespace-nowrap" : "whitespace-nowrap"}`}
                style={{ transform: `translateY(${band.shift ?? 0}em)` }}
              >
                <a
                  href={band.url}
                  target="_blank"
                  className={`block pt-[0.17em] pb-[0.15em] outline-white transition-transform duration-200 ${labelColors[band.color]} ${band.url ? "group-hover:-rotate-2" : ""}`}
                  style={{
                    paddingInline: `${labelPadding}em`,
                    width: band.name ? undefined : `${labelWidth(band)}em`,
                  }}
                >
                  {band.name || "\u00A0"}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
