"use client";

import { useEffect, useMemo, useState } from "react";
import { useAnalysisFlow } from "@/context/analysis-flow";
import {
  formatTimestamp,
  getTrackPosition,
  type DetectedTrack,
  type SimilarTrack,
  waveformHeights,
} from "@/lib/set-analysis";

const TIMELINE_BARS = 160;
const SEGMENT_COLORS = [
  "rgba(147, 51, 234, 0.45)",
  "rgba(124, 58, 237, 0.5)",
  "rgba(167, 139, 250, 0.4)",
  "rgba(139, 92, 246, 0.48)",
  "rgba(192, 132, 252, 0.38)",
  "rgba(109, 40, 217, 0.46)",
  "rgba(168, 85, 247, 0.42)",
  "rgba(126, 34, 206, 0.44)",
];

type AnalysisResultProps = {
  isReady: boolean;
  isAnalyzing: boolean;
};

export function AnalysisResult({ isReady, isAnalyzing }: AnalysisResultProps) {
  const { submittedUrl, sessionId, analysis } = useAnalysisFlow();
  const [selectedId, setSelectedId] = useState("1");
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!analysis?.tracks.length) return;
    const defaultTrack =
      analysis.tracks[Math.min(2, analysis.tracks.length - 1)] ?? analysis.tracks[0];
    setSelectedId(defaultTrack.id);
    setHoveredId(null);
  }, [sessionId, analysis]);

  const heights = useMemo(
    () => waveformHeights(TIMELINE_BARS, analysis?.waveformSeed ?? 1),
    [analysis?.waveformSeed],
  );

  if (!submittedUrl || !analysis) return null;

  const selected = analysis.tracks.find((t) => t.id === selectedId) ?? analysis.tracks[0];
  const activeId = hoveredId ?? selectedId;
  const activeTrack = analysis.tracks.find((t) => t.id === activeId) ?? selected;
  const position = getTrackPosition(activeTrack, analysis.durationSec);
  const similar = analysis.similarByTrackId[selected.id] ?? [];

  return (
    <section className="relative px-6 pb-20 pt-4 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isReady
                    ? "bg-emerald-400 shadow-[0_0_10px_rgb(52_211_153/0.7)]"
                    : "animate-pulse bg-violet-400 shadow-[0_0_10px_rgb(167_139_250/0.6)]"
                }`}
              />
              <span
                className={`text-[11px] font-medium tracking-wide ${
                  isReady ? "text-emerald-400/90" : "text-violet-300/90"
                }`}
              >
                {isReady ? "Analysis complete" : "Analyzing…"}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Analyzed YouTube Set
            </h2>
            <div className="mt-2 max-w-xl">
              <p className="text-[11px] font-medium tracking-wide text-violet-300/90">
                Source: YouTube URL
              </p>
              <p
                key={submittedUrl}
                className="mt-1 break-all font-mono text-xs leading-relaxed text-mist transition-opacity"
                title={submittedUrl}
              >
                {submittedUrl}
              </p>
            </div>
          </div>
          {isReady && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="glow-hover rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-[13px] text-mist transition-all hover:text-white"
              >
                Export M3U
              </button>
              <button
                type="button"
                className="glow-hover rounded-lg border border-violet-500/30 bg-violet-600/15 px-4 py-2 text-[13px] font-medium text-violet-100 transition-all hover:border-violet-400/50 hover:shadow-[0_0_28px_rgb(147_51_234/0.25)]"
              >
                Save to library
              </button>
            </div>
          )}
        </div>

        {isAnalyzing && !isReady && (
          <div className="result-panel mb-6 rounded-2xl border border-violet-500/15 px-6 py-10 text-center">
            <p className="text-sm text-mist">Building tracklist and waveform for this set…</p>
            <p className="mt-2 font-mono text-xs text-violet-300/80">{submittedUrl}</p>
          </div>
        )}

        {isReady && (
        <div className="result-panel overflow-hidden rounded-2xl">
          <div className="border-b border-white/[0.06] p-5 sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] font-medium uppercase tracking-wider text-ghost">
                Waveform timeline
              </p>
              <div className="flex flex-wrap gap-2">
                <SetChip label="BPM" value={String(analysis.bpm)} />
                <SetChip label="Genre" value={analysis.genre} />
                <SetChip label="Key" value={analysis.key} />
                <SetChip label="Tracks" value={String(analysis.tracks.length)} />
              </div>
            </div>

            <div
              className="relative rounded-xl border border-violet-500/10 bg-black/40 p-4 sm:p-5"
              style={{ boxShadow: "inset 0 0 60px rgb(88 28 135 / 0.08)" }}
            >
              <div className="relative mb-3 h-9 sm:h-10">
                {analysis.tracks.map((track, i) => {
                  const pos = getTrackPosition(track, analysis.durationSec);
                  const isActive = track.id === activeId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      className="absolute top-0 h-full rounded-md border transition-all duration-300"
                      style={{
                        left: `${pos.left}%`,
                        width: `${pos.width}%`,
                        background: SEGMENT_COLORS[i % SEGMENT_COLORS.length],
                        borderColor: isActive
                          ? "rgba(196, 181, 253, 0.55)"
                          : "rgba(255, 255, 255, 0.06)",
                        boxShadow: isActive
                          ? "0 0 24px rgb(147 51 234 / 0.35), inset 0 0 12px rgb(168 85 247 / 0.15)"
                          : "none",
                        opacity: hoveredId && hoveredId !== track.id ? 0.45 : 1,
                        transform: isActive ? "scaleY(1.05)" : "scaleY(1)",
                      }}
                      onMouseEnter={() => setHoveredId(track.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onClick={() => setSelectedId(track.id)}
                      aria-label={`${track.title} at ${formatTimestamp(track.startSec)}`}
                    />
                  );
                })}
              </div>

              <div className="relative flex h-28 items-end gap-[2px] sm:h-36 md:h-40">
                {heights.map((h, i) => {
                  const barProgress = (i / TIMELINE_BARS) * 100;
                  const nearPlayhead = Math.abs(barProgress - position.center) < 2.5;
                  return (
                    <div
                      key={i}
                      className="min-w-0 flex-1 origin-bottom rounded-sm transition-all duration-300"
                      style={{
                        height: `${h}%`,
                        background: nearPlayhead
                          ? "linear-gradient(to top, rgb(88 28 135 / 0.6), rgb(196 181 253 / 0.9))"
                          : "linear-gradient(to top, rgb(46 16 101 / 0.5), rgb(139 92 246 / 0.35))",
                        boxShadow: nearPlayhead
                          ? "0 0 10px rgb(167 139 250 / 0.4)"
                          : "none",
                      }}
                    />
                  );
                })}
                <div
                  className="playhead-line pointer-events-none absolute top-0 bottom-0 z-10 w-0.5 transition-all duration-500 ease-out"
                  style={{
                    left: `${position.center}%`,
                    background: "linear-gradient(to bottom, transparent, rgb(221 214 254), transparent)",
                    boxShadow: "0 0 20px rgb(196 181 253 / 0.7), 0 0 40px rgb(147 51 234 / 0.4)",
                  }}
                />
              </div>

              <div className="mt-4 flex justify-between font-mono text-[11px] tabular-nums text-ghost">
                <span>0:00</span>
                <span className="text-violet-300/80">
                  {formatTimestamp(activeTrack.startSec)} — {formatTimestamp(activeTrack.endSec)}
                </span>
                <span>{analysis.duration}</span>
              </div>
            </div>
          </div>

          <div className="grid gap-0 lg:grid-cols-5">
            <div className="border-b border-white/[0.06] lg:col-span-3 lg:border-b-0 lg:border-r">
              <div className="hidden grid-cols-[2.5rem_4.5rem_1fr_3.5rem_5.5rem_2.5rem] gap-3 border-b border-white/[0.06] px-5 py-3 text-[10px] font-medium uppercase tracking-wider text-ghost sm:grid sm:px-6">
                <span>#</span>
                <span>Time</span>
                <span>Track</span>
                <span>BPM</span>
                <span>Genre</span>
                <span className="text-right">Key</span>
              </div>
              <ul className="max-h-[420px] overflow-y-auto sm:max-h-[480px]">
                {analysis.tracks.map((track, i) => (
                  <TrackListItem
                    key={track.id}
                    track={track}
                    index={i + 1}
                    selected={track.id === selectedId}
                    hovered={track.id === hoveredId}
                    onSelect={() => setSelectedId(track.id)}
                    onHover={(v) => setHoveredId(v ? track.id : null)}
                  />
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <SelectedTrackPanel track={selected} />
              <SimilarTracks tracks={similar} />
            </div>
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

function SetChip({ label, value }: { label: string; value: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 text-xs">
      <span className="text-ghost">{label}</span>
      <span className="font-medium text-white">{value}</span>
    </span>
  );
}

function TrackListItem({
  track,
  index,
  selected,
  hovered,
  onSelect,
  onHover,
}: {
  track: DetectedTrack;
  index: number;
  selected: boolean;
  hovered: boolean;
  onSelect: () => void;
  onHover: (hovering: boolean) => void;
}) {
  const highlight = selected || hovered;

  return (
    <li>
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={() => onHover(true)}
        onMouseLeave={() => onHover(false)}
        className={`track-row glow-hover group grid w-full grid-cols-[2.5rem_4.5rem_1fr] gap-3 border-b border-white/[0.04] px-5 py-3.5 text-left transition-all duration-300 sm:grid-cols-[2.5rem_4.5rem_1fr_3.5rem_5.5rem_2.5rem] sm:px-6 ${
          highlight
            ? "border-violet-500/20 bg-violet-500/[0.08] shadow-[inset_3px_0_0_rgb(167_139_250)]"
            : "hover:bg-white/[0.02]"
        }`}
      >
        <span className="font-mono text-[11px] tabular-nums text-ghost">
          {index.toString().padStart(2, "0")}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-violet-300/90">
          {formatTimestamp(track.startSec)}
        </span>
        <div className="min-w-0">
          <p className="truncate font-medium text-white transition-colors group-hover:text-violet-100">
            {track.title}
          </p>
          <p className="truncate text-xs text-mist">{track.artist}</p>
          <div className="mt-2 flex flex-wrap gap-1.5 sm:hidden">
            <GenreTag genre={track.genre} />
            <span className="rounded-md border border-violet-500/20 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-200/90">
              {track.bpm} BPM
            </span>
            <span className="rounded-md border border-white/[0.08] px-2 py-0.5 font-mono text-[10px] text-mist">
              {track.key}
            </span>
          </div>
        </div>
        <span className="hidden font-mono text-xs text-mist sm:block">{track.bpm}</span>
        <span className="hidden sm:block">
          <GenreTag genre={track.genre} />
        </span>
        <span className="hidden text-right font-mono text-xs text-violet-300/90 sm:block">
          {track.key}
        </span>
      </button>
    </li>
  );
}

function GenreTag({ genre }: { genre: string }) {
  return (
    <span className="inline-block max-w-[5.5rem] truncate rounded-md border border-violet-500/15 bg-violet-500/[0.08] px-2 py-0.5 text-[10px] text-violet-200/80 transition-colors hover:border-violet-400/30 hover:text-violet-100">
      {genre}
    </span>
  );
}

function SelectedTrackPanel({ track }: { track: DetectedTrack }) {
  return (
    <div className="border-b border-white/[0.06] p-5 sm:p-6">
      <p className="text-[10px] font-medium uppercase tracking-wider text-ghost">
        Selected track
      </p>
      <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-semibold text-white">
        {track.title}
      </h3>
      <p className="mt-0.5 text-sm text-violet-300/90">{track.artist}</p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <DetailCell label="BPM" value={String(track.bpm)} />
        <DetailCell label="Key" value={track.key} />
        <DetailCell label="Match" value={`${track.confidence}%`} />
      </div>

      <div className="mt-3">
        <GenreTag genre={track.genre} />
      </div>

      <p className="mt-3 font-mono text-[11px] text-ghost">
        {formatTimestamp(track.startSec)} → {formatTimestamp(track.endSec)}
      </p>
    </div>
  );
}

function DetailCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 transition-colors hover:border-violet-500/20 hover:bg-violet-500/[0.04]">
      <p className="text-[10px] text-ghost">{label}</p>
      <p className="mt-0.5 font-mono text-sm font-medium text-white">{value}</p>
    </div>
  );
}

function SimilarTracks({ tracks }: { tracks: SimilarTrack[] }) {
  return (
    <div className="p-5 sm:p-6">
      <p className="text-[10px] font-medium uppercase tracking-wider text-ghost">
        Similar tracks
      </p>
      <p className="mt-1 text-xs text-mist">Harmonic & tempo matches from our catalog</p>

      <ul className="mt-4 space-y-2">
        {tracks.map((t) => (
          <li key={t.id}>
            <button
              type="button"
              className="similar-card glow-hover group flex w-full items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-left transition-all duration-300 hover:border-violet-500/25"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-violet-500/20 bg-violet-500/10 font-mono text-[10px] font-semibold text-violet-300">
                {t.match}%
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white group-hover:text-violet-100">
                  {t.title}
                </p>
                <p className="truncate text-xs text-mist">{t.artist}</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  <span className="text-[10px] text-ghost">{t.bpm} BPM</span>
                  <span className="text-[10px] text-ghost">·</span>
                  <span className="text-[10px] text-ghost">{t.key}</span>
                  <span className="text-[10px] text-ghost">·</span>
                  <span className="text-[10px] text-violet-300/70">{t.genre}</span>
                </div>
              </div>
              <svg
                className="h-4 w-4 shrink-0 text-ghost transition-all group-hover:translate-x-0.5 group-hover:text-violet-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
