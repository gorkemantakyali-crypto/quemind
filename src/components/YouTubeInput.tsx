"use client";

import { FormEvent, useState } from "react";
import { useAnalysisFlow } from "@/context/analysis-flow";

export function YouTubeInput() {
  const [url, setUrl] = useState("");
  const [focused, setFocused] = useState(false);
  const { isAnalyzing, startAnalysis } = useAnalysisFlow();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim() || isAnalyzing) return;
    startAnalysis(url);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`elegant-panel relative overflow-hidden rounded-xl transition-shadow duration-500 ${
        focused ? "shadow-[0_8px_40px_rgb(88_28_135/0.2)]" : ""
      } ${isAnalyzing ? "ring-1 ring-violet-500/30" : ""}`}
    >
      {isAnalyzing && (
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-40"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgb(147 51 234 / 0.12), transparent)",
            animation: "shimmer-sweep 2s ease-in-out infinite",
          }}
        />
      )}

      <div className="relative flex flex-col sm:flex-row sm:items-stretch">
        <div className="flex flex-1 items-center gap-3 border-b border-white/[0.06] px-4 py-3.5 sm:border-b-0 sm:border-r">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/[0.04] text-red-400/90">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .6 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.8zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
            </svg>
          </span>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            disabled={isAnalyzing}
            placeholder="youtube.com/watch?v=… — festival set, radio mix, live stream"
            className="w-full min-w-0 bg-transparent text-sm text-white placeholder:text-ghost/80 outline-none disabled:opacity-60"
            aria-label="YouTube set URL"
          />
        </div>

        <button
          type="submit"
          disabled={isAnalyzing}
          className="relative flex items-center justify-center gap-2 overflow-hidden bg-violet-600/90 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:bg-violet-500 disabled:cursor-wait sm:min-w-[148px]"
        >
          {isAnalyzing ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/25 border-t-white" />
              Analyzing…
            </>
          ) : (
            "Analyze set"
          )}
        </button>
      </div>
    </form>
  );
}
