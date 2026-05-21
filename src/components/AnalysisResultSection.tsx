"use client";

import { AnalysisResult } from "./AnalysisResult";
import { useAnalysisFlow } from "@/context/analysis-flow";

export function AnalysisResultSection() {
  const { submittedUrl, sessionId, isComplete, isAnalyzing } = useAnalysisFlow();

  if (!submittedUrl) return null;

  return (
    <div
      id="results"
      key={sessionId}
      className={isComplete ? "analysis-reveal" : undefined}
    >
      <AnalysisResult isReady={isComplete} isAnalyzing={isAnalyzing} />
    </div>
  );
}
