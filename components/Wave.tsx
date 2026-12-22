type Color = "primary" | "secondary" | "dark" | "white" | "transparent";

type WaveProps = {
  above: Color;
  stripes: Color[];
  below: Color;
  /** 0 to 1. Moves the curve sideways, so that the waves on a page don't look the same. */
  phase: number;
  animated?: boolean;
};

type Layer = {
  top: number;
  height: number;
  bottom: number;
  shift: number;
  seconds: number;
};

const cssColors: Record<Color, string> = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  dark: "var(--dark)",
  white: "white",
  transparent: "transparent",
};

const layersForTwoStripes: Layer[] = [
  { top: 66, height: 44, bottom: 170, shift: 0, seconds: 26 },
  { top: 108, height: 40, bottom: 206, shift: 0.035, seconds: 34 },
  { top: 150, height: 36, bottom: 224, shift: 0.075, seconds: 44 },
];

const layersForThreeStripes: Layer[] = [
  { top: 56, height: 38, bottom: 172, shift: 0, seconds: 26 },
  { top: 92, height: 36, bottom: 192, shift: 0.03, seconds: 34 },
  { top: 128, height: 34, bottom: 213, shift: 0.06, seconds: 56 },
  { top: 164, height: 31, bottom: 224, shift: 0.09, seconds: 44 },
];

const waveLength = 1440;

// Two sine waves added together. The path is two wave lengths long, so it can move in a loop.
function wavePath({ top, height, bottom, shift }: Layer, phase: number) {
  const start = phase + shift;
  const bigAngle = (x: number) => 2 * Math.PI * (x / waveLength + start);
  const smallAngle = (x: number) => 2 * Math.PI * ((2 * x) / waveLength + start * 1.7 + 0.2);

  const y = (x: number) =>
    top + height * Math.sin(bigAngle(x)) + height * 0.38 * Math.sin(smallAngle(x));
  const slope = (x: number) =>
    ((2 * Math.PI) / waveLength) *
    (height * Math.cos(bigAngle(x)) + height * 0.76 * Math.cos(smallAngle(x)));

  const step = 90;
  const third = step / 3;
  let path = `M0 ${y(0).toFixed(1)}`;

  for (let x = 0; x < 2 * waveLength; x += step) {
    const next = x + step;
    const firstHandle = `${x + third} ${(y(x) + slope(x) * third).toFixed(1)}`;
    const secondHandle = `${next - third} ${(y(next) - slope(next) * third).toFixed(1)}`;
    path += `C${firstHandle} ${secondHandle} ${next} ${y(next).toFixed(1)}`;
  }

  return `${path}V${bottom}H0Z`;
}

export function Wave({ above, stripes, below, phase, animated = false }: WaveProps) {
  const layers = stripes.length === 3 ? layersForThreeStripes : layersForTwoStripes;
  const colors = [...stripes, below];

  return (
    <div aria-hidden className="pointer-events-none relative z-1 -my-0.5">
      {/* These two cover the thin gaps that browsers leave between the wave and its neighbours. */}
      <div className="absolute inset-x-0 top-0 h-[66%]" style={{ background: cssColors[above] }} />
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
            fill={cssColors[colors[index]]}
            className={animated ? "animate-wave motion-reduce:animate-none" : undefined}
            style={animated ? { animationDuration: `${layer.seconds}s` } : undefined}
          />
        ))}
      </svg>
    </div>
  );
}
