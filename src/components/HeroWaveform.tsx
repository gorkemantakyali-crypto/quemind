"use client";

const BAR_COUNT = 112;

type HeroWaveformProps = {
  isAnalyzing: boolean;
};

/** Soft, low-contrast heights tuned for the hero — not the results timeline. */
function heroWaveformHeights(count: number, seed = 2.4): number[] {
  return Array.from({ length: count }, (_, i) => {
    const slow = Math.sin(i * 0.11 + seed) * 0.28;
    const mid = Math.cos(i * 0.07 + seed * 1.15) * 0.22;
    const drift = Math.sin(i * 0.04 + seed * 0.6) * 0.14;
    const blend = (slow + mid + drift + 0.52) / 1.16;
    const eased = Math.pow(Math.max(0, Math.min(1, blend)), 1.35);
    return 14 + eased * 24;
  });
}

export function HeroWaveform({ isAnalyzing }: HeroWaveformProps) {
  const heights = heroWaveformHeights(BAR_COUNT);

  return (
    <div
      className="hero-waveform relative w-full overflow-hidden py-10 sm:py-14"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-violet-950/[0.06] via-transparent to-transparent" />

      <div
        className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-void via-void/80 to-transparent"
        style={{ maskImage: "linear-gradient(to top, black 30%, transparent)" }}
      />

      <div className="relative mx-auto flex h-[min(22vh,168px)] max-w-5xl items-end justify-center gap-[3px] px-8 sm:h-[min(26vh,200px)] sm:gap-1 sm:px-12 md:max-w-4xl">
        {heights.map((h, i) => {
          const delay = (i % 20) * 0.11;
          const duration = (isAnalyzing ? 2.1 : 2.9) + (i % 7) * 0.18;
          const nearCenter = Math.abs(i - BAR_COUNT / 2) < BAR_COUNT * 0.12;

          return (
            <div
              key={i}
              data-bar
              className="w-px shrink-0 origin-bottom rounded-full sm:w-[2px]"
              style={{
                height: `${h}%`,
                maxHeight: "42%",
                background: nearCenter
                  ? isAnalyzing
                    ? "linear-gradient(to top, rgb(46 16 101 / 0.65), rgb(91 33 182 / 0.5))"
                    : "linear-gradient(to top, rgb(46 16 101 / 0.5), rgb(91 33 182 / 0.38))"
                  : isAnalyzing
                    ? "linear-gradient(to top, rgb(30 15 50 / 0.55), rgb(67 56 110 / 0.42))"
                    : "linear-gradient(to top, rgb(30 15 50 / 0.45), rgb(67 56 110 / 0.28))",
                animation: `waveform-pulse-hero ${duration}s cubic-bezier(0.45, 0, 0.55, 1) infinite`,
                animationDelay: `${delay}s`,
              }}
            />
          );
        })}
      </div>

      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-violet-400/25 to-transparent transition-opacity duration-1000 ${
          isAnalyzing ? "h-[55%] opacity-80" : "h-[40%] opacity-40"
        }`}
        style={{ animation: "playhead-glow 6s ease-in-out infinite" }}
      />
    </div>
  );
}
