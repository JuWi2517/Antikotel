import type { BandRow } from "@/content/types";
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

function rowWidth({ indent, bands }: BandRow) {
  const labels = bands.map((band) => headingWidth(band.name) + 2 * labelPadding);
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
        {rows.map((row) => (
          <ul
            key={row.bands[0].name}
            className={`flex ${wrapOnPhone ? "@max-[640px]:contents" : ""}`}
            style={{ gap: `${gap}em`, marginLeft: `${row.indent}em` }}
          >
            {row.bands.map((band) => (
              <li
                key={band.name}
                className={`group ${wrapOnPhone ? "@min-[640px]:whitespace-nowrap" : "whitespace-nowrap"}`}
                style={{ transform: `translateY(${band.shift ?? 0}em)` }}
              >
                <a
                  href={band.url}
                  target="_blank"
                  className={`block pt-[0.17em] pb-[0.15em] outline-white transition-transform duration-200 ${labelColors[band.color]} ${band.url ? "group-hover:-rotate-2" : ""}`}
                  style={{ paddingInline: `${labelPadding}em` }}
                >
                  {band.name}
                </a>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
