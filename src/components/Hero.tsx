"use client";

import { AnalysisProgress } from "./AnalysisProgress";
import { HeroWaveform } from "./HeroWaveform";
import { SetAnalysisPreview } from "./SetAnalysisPreview";
import { YouTubeInput } from "./YouTubeInput";
import { useAnalysisFlow } from "@/context/analysis-flow";

export function Hero() {
  const { phase, isAnalyzing, isComplete, submittedUrl } = useAnalysisFlow();

  return (
    <section id="analyze" className="relative">
      <HeroWaveform isAnalyzing={isAnalyzing} />

      <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-4 lg:px-8">
        <p className="animate-fade-up text-center text-[11px] font-medium tracking-[0.12em] text-violet-300/80">
          AI DJ set intelligence
        </p>

        <h1 className="animate-fade-up stagger-1 mt-4 text-center font-[family-name:var(--font-syne)] text-[2rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-[3.25rem]">
          Understand every set.
          <br />
          <span className="text-gradient">Discover every track.</span>
        </h1>

        <p className="animate-fade-up stagger-2 mx-auto mt-5 max-w-lg text-center text-[15px] leading-relaxed text-mist">
          Paste a mix from YouTube. QueMind segments the set, identifies each track,
          and surfaces BPM, key, and genre — built for selectors and crate diggers.
        </p>

        <div className="animate-fade-up stagger-3 mt-10">
          <YouTubeInput />
        </div>

        <div className="animate-fade-up stagger-4">
          {isAnalyzing && <AnalysisProgress />}
          {phase === "idle" && !submittedUrl && <SetAnalysisPreview />}
          {submittedUrl && (isAnalyzing || isComplete) && (
            <p className="mt-6 text-center text-xs text-violet-300/70">
              {isComplete
                ? "Analysis complete — full breakdown below ↓"
                : "New set detected — analysis updating below…"}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
