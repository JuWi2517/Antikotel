export type WaveColor = "primary" | "secondary" | "dark" | "white" | "transparent";

type WaveProps = {
  above: WaveColor;
  /** Two or three stripes between the colour above and the colour below. */
  stripes: WaveColor[];
  below: WaveColor;
  /** 0 to 1. Moves the curve sideways, so that the waves on a page don't look the same. */
  phase: number;
  animated?: boolean;
};

type Layer = {
  /** Where the curve is, how high it goes and where the layer ends, from the top of the picture. */
  top: number;
  height: number;
  bottom: number;
  /** Moves the layer sideways a little, so that the stripes are not equally thick everywhere. */
  shift: number;
};

const cssColors: Record<WaveColor, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  dark: "var(--dark)",
  white: "white",
  transparent: "transparent",
};

// One layer for each stripe and the last one for the colour below.
const layersForTwoStripes: Layer[] = [
  { top: 66, height: 44, bottom: 170, shift: 0 },
  { top: 108, height: 40, bottom: 206, shift: 0.035 },
  { top: 150, height: 36, bottom: 224, shift: 0.075 },
];
const layersForThreeStripes: Layer[] = [
  { top: 56, height: 38, bottom: 172, shift: 0 },
  { top: 92, height: 36, bottom: 192, shift: 0.03 },
  { top: 128, height: 34, bottom: 213, shift: 0.06 },
  { top: 164, height: 31, bottom: 224, shift: 0.09 },
];

// Every layer moves at a different speed.
const animationSeconds = [26, 34, 56, 44];

const waveLength = 1440;
const distanceBetweenPoints = 20;

export function Wave({ above, stripes, below, phase, animated = false }: WaveProps) {
  const layers = stripes.length === 3 ? layersForThreeStripes : layersForTwoStripes;
  const layerColors = [...stripes, below];

  return (
    <div aria-hidden className="pointer-events-none relative z-1 -my-0.5">
      {/* These two cover the thin gaps that browsers leave between the wave and its neighbours. */}
      <div
        className="absolute inset-x-0 top-0 h-[66%]"
        style={{ background: cssColors[above] }}
      />
      <div
        className="absolute inset-x-0 top-[94%] -bottom-px"
        style={{ background: cssColors[below] }}
      />

      <svg
        viewBox={`0 0 ${waveLength} 220`}
        preserveAspectRatio="none"
        className="relative block h-[clamp(104px,15.2vw,236px)] w-full overflow-hidden"
      >
        {layers.map((layer, index) => (
          <path
            key={index}
            d={wavePath(layer, phase)}
            fill={cssColors[layerColors[index]]}
            className={animated ? "animate-wave motion-reduce:animate-none" : ""}
            style={{ animationDuration: `${animationSeconds[index]}s` }}
          />
        ))}
      </svg>
    </div>
  );
}

// The curve is a big wave with a smaller one on top of it.
// It is two wave lengths long, so that the animation can move it in a loop.
function wavePath({ top, height, bottom, shift }: Layer, phase: number) {
  const start = phase + shift;
  const points: string[] = [];

  for (let x = 0; x <= 2 * waveLength; x += distanceBetweenPoints) {
    const bigWave = Math.sin(2 * Math.PI * (x / waveLength + start));
    const smallWave = Math.sin(2 * Math.PI * ((2 * x) / waveLength + 1.7 * start + 0.2));
    const y = top + height * (bigWave + 0.38 * smallWave);

    points.push(`${x} ${y.toFixed(1)}`);
  }

  return `M${points.join("L")}V${bottom}H0Z`;
}