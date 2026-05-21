"use client";

import { ANALYSIS_STEPS, useAnalysisFlow } from "@/context/analysis-flow";

function truncateUrl(url: string, max = 48) {
  if (url.length <= max) return url;
  return `${url.slice(0, max)}…`;
}

export function AnalysisProgress() {
  const { progress, activeStepIndex, submittedUrl } = useAnalysisFlow();

  return (
    <div className="analysis-progress mt-8 overflow-hidden rounded-2xl border border-violet-500/20">
      <div className="relative px-5 py-6 sm:px-7 sm:py-7">
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgb(147 51 234 / 0.15), transparent 70%)",
          }}
        />

        <div className="relative flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium tracking-wide text-violet-300/90">
              Neural pipeline active
            </p>
            <p className="mt-1 font-[family-name:var(--font-syne)] text-lg font-semibold text-white">
              Analyzing your set
            </p>
            {submittedUrl && (
              <p className="mt-1 max-w-xs truncate font-mono text-[10px] text-ghost">
                {truncateUrl(submittedUrl)}
              </p>
            )}
          </div>
          <div className="text-right">
            <span className="font-mono text-3xl font-light tabular-nums tracking-tight text-white">
              {progress}
              <span className="text-lg text-violet-300/80">%</span>
            </span>
          </div>
        </div>

        <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
          <div
            className="progress-bar-glow absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-violet-700 via-violet-400 to-violet-200 transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute inset-y-0 left-0 w-24 rounded-full opacity-70 blur-md"
            style={{
              left: `calc(${progress}% - 3rem)`,
              background: "rgb(196 181 253 / 0.5)",
            }}
          />
        </div>

        <ul className="relative mt-6 space-y-3">
          {ANALYSIS_STEPS.map((step, i) => {
            const done = i < activeStepIndex;
            const active = i === activeStepIndex;

            return (
              <li
                key={step.id}
                className={`flex items-center gap-3 text-sm transition-all duration-500 ${
                  done || active ? "opacity-100" : "opacity-35"
                }`}
              >
                <StepIndicator done={done} active={active} />
                <span
                  className={
                    active
                      ? "font-medium text-white"
                      : done
                        ? "text-mist"
                        : "text-ghost"
                  }
                >
                  {step.label}
                  {active && (
                    <span className="ml-0.5 inline-block w-4 animate-pulse text-violet-300/90">
                      …
                    </span>
                  )}
                </span>
                {done && (
                  <span className="ml-auto font-mono text-[10px] text-emerald-400/90">done</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function StepIndicator({ done, active }: { done: boolean; active: boolean }) {
  if (done) {
    return (
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-500/25 text-violet-300">
        <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
    );
  }

  if (active) {
    return (
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="absolute inset-0 animate-ping rounded-full bg-violet-400/30" />
        <span className="relative h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_12px_rgb(196_181_253/0.8)]" />
      </span>
    );
  }

  return <span className="h-5 w-5 rounded-full border border-white/10" />;
}
