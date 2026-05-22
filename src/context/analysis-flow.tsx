"use client";

import { generateSetAnalysis } from "@/lib/generate-set-analysis";
import type { SetAnalysis } from "@/lib/set-analysis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type AnalysisPhase = "idle" | "analyzing" | "complete";

export const ANALYSIS_STEPS = [
  { id: "scan", label: "Scanning audio", until: 38 },
  { id: "detect", label: "Detecting tracks", until: 72 },
  { id: "match", label: "Matching metadata", until: 100 },
] as const;

const DURATION_MS = 4800;
const TICK_MS = 48;

export type AnalysisFlowContextValue = {
  phase: AnalysisPhase;
  progress: number;
  activeStepIndex: number;
  submittedUrl: string | null;
  analysis: SetAnalysis | null;
  sessionId: number;
  isAnalyzing: boolean;
  isComplete: boolean;
  startAnalysis: (url: string) => void;
  reset: () => void;
};

const defaultContextValue: AnalysisFlowContextValue = {
  phase: "idle",
  progress: 0,
  activeStepIndex: 0,
  submittedUrl: null,
  analysis: null,
  sessionId: 0,
  isAnalyzing: false,
  isComplete: false,
  startAnalysis: () => {},
  reset: () => {},
};

const AnalysisFlowContext =
  createContext<AnalysisFlowContextValue>(defaultContextValue);

export function AnalysisFlowProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<AnalysisPhase>("idle");
  const [progress, setProgress] = useState(0);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<SetAnalysis | null>(null);
  const [sessionId, setSessionId] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef(0);

  const activeStepIndex = ANALYSIS_STEPS.findIndex((s) => progress < s.until);
  const resolvedStepIndex =
    activeStepIndex === -1 ? ANALYSIS_STEPS.length - 1 : activeStepIndex;

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTimer();
    setPhase("idle");
    setProgress(0);
    setSubmittedUrl(null);
    setAnalysis(null);
    setSessionId(0);
  }, [clearTimer]);

  const startAnalysis = useCallback(
    async (url: string) => {
      const trimmed = url.trim();
      if (!trimmed) return;

      console.log("[QueMind] Analysis started:", trimmed);

      clearTimer();
      setSubmittedUrl(trimmed);
      setSessionId((id) => id + 1);
      setPhase("analyzing");
      setProgress(0);
      startTimeRef.current = Date.now();

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - startTimeRef.current;
        const next = Math.min(90, Math.round((elapsed / 60000) * 90));
        setProgress(next);
      }, TICK_MS);

      try {
        const response = await fetch('/api/analyze-set', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ youtubeUrl: trimmed }),
        });
        const data = await response.json();
        if (data.status === 'success') {
          setAnalysis({
            setTitle: 'Analyzed Set',
            venue: 'YouTube',
            source: trimmed,
            duration: new Date(data.duration * 1000).toISOString().substr(11, 8),
            durationSec: data.duration,
            bpm: 128,
            genre: 'Electronic',
            key: 'Am',
            waveformSeed: 50,
            tracks: data.tracks,
            similarByTrackId: {},
          });
        }
      } catch (e) {
        console.error('Analysis failed:', e);
      } finally {
        clearTimer();
        setProgress(100);
        setPhase("complete");
        requestAnimationFrame(() => {
          document.getElementById("results")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        });
      }
    },
    [clearTimer],
  );

  useEffect(() => () => clearTimer(), [clearTimer]);

  const value: AnalysisFlowContextValue = {
    phase,
    progress,
    activeStepIndex: resolvedStepIndex,
    submittedUrl,
    analysis,
    sessionId,
    isAnalyzing: phase === "analyzing",
    isComplete: phase === "complete",
    startAnalysis,
    reset,
  };

  return (
    <AnalysisFlowContext.Provider value={value}>
      {children}
    </AnalysisFlowContext.Provider>
  );
}

export function useAnalysisFlow() {
  return useContext(AnalysisFlowContext);
}
