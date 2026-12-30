import { Wave, type WaveColor } from "./Wave";

type PageLayoutProps = {
  background: "white" | "secondary";
  waveStripes: WaveColor[];
  wavePhase: number;
  children: React.ReactNode;
};

const backgrounds = {
  white: "bg-white",
  secondary: "bg-secondary",
};

// The light pages: content and a wave into the dark footer.
export function PageLayout({ background, waveStripes, wavePhase, children }: PageLayoutProps) {
  return (
    <main>
      <div className={`text-black ${backgrounds[background]}`}>
        <div className="page-width pt-page-top pb-block">{children}</div>
      </div>
      <Wave above={background} stripes={waveStripes} below="dark" phase={wavePhase} />
    </main>
  );
}