"use client";

import { generateSetAnalysis } from "@/lib/generate-set-analysis";
import { formatTimestamp, type DetectedTrack, waveformHeights } from "@/lib/set-analysis";

const TIMELINE_BARS = 96;
const PREVIEW_SEED_URL = "__quemind_idle_preview__";

const segmentColors = [
  "rgba(147, 51, 234, 0.4)",
  "rgba(124, 58, 237, 0.45)",
  "rgba(167, 139, 250, 0.35)",
  "rgba(139, 92, 246, 0.42)",
  "rgba(192, 132, 252, 0.33)",
  "rgba(109, 40, 217, 0.4)",
  "rgba(168, 85, 247, 0.38)",
  "rgba(126, 34, 206, 0.4)",
];

export function SetAnalysisPreview() {
  const preview = generateSetAnalysis(PREVIEW_SEED_URL);
  const { duration, durationSec, bpm, genre, key, tracks, waveformSeed } = preview;
  const heights = waveformHeights(TIMELINE_BARS, waveformSeed);
  const previewTracks = tracks.slice(0, 5);

  return (
    <div className="elegant-panel mt-8 w-full overflow-hidden rounded-2xl">
      <div className="flex flex-col gap-6 border-b border-white/[0.06] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="text-[11px] font-medium tracking-wide text-violet-300/90">
              Set analysis preview
            </p>
            <h3 className="mt-1 font-[family-name:var(--font-syne)] text-lg font-semibold text-white sm:text-xl">
              Sample DJ set output
            </h3>
            <p className="mt-0.5 text-sm text-mist">Paste a URL to generate your own tracklist</p>
          </div>
          <div className="flex items-center gap-3 text-xs text-ghost">
            <span className="font-mono tabular-nums">{duration}</span>
            <span className="h-3 w-px bg-white/10" />
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgb(167_139_250/0.5)]" />
              {tracks.length} tracks identified
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Metric label="BPM" value={String(bpm)} sub="avg. tempo" />
          <Metric label="Genre" value={genre} sub="dominant" />
          <Metric label="Key" value={key} sub="harmonic center" />
        </div>
      </div>

      <div className="border-b border-white/[0.06] px-5 py-5 sm:px-6">
        <div className="mb-3 flex items-center justify-between text-[11px] text-ghost">
          <span>Waveform timeline</span>
          <span className="font-mono tabular-nums text-violet-300/80">14:22 elapsed</span>
        </div>

        <div className="relative rounded-xl border border-white/[0.06] bg-black/30 p-3 sm:p-4">
          <div className="relative mb-2 h-7">
            {tracks.map((track, i) => {
              const left = (track.startSec / durationSec) * 100;
              const width = ((track.endSec - track.startSec) / durationSec) * 100;
              return (
                <div
                  key={track.id}
                  className="absolute top-0 h-full rounded-sm border border-white/[0.08]"
                  style={{
                    left: `${left}%`,
                    width: `${width}%`,
                    background: segmentColors[i % segmentColors.length],
                  }}
                  title={`${track.title} — ${formatTimestamp(track.startSec)}`}
                />
              );
            })}
          </div>

          <div
            className="relative flex h-20 items-end gap-px sm:h-24"
            style={{
              maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
            }}
          >
            {heights.map((h, i) => (
              <div
                key={i}
                className="min-w-0 flex-1 origin-bottom rounded-sm bg-violet-500/20"
                style={{ height: `${h * 0.85}%` }}
              />
            ))}
            <div
              className="playhead-line absolute top-0 bottom-0 z-10 w-px bg-violet-200/90"
              style={{
                left: "40.5%",
                boxShadow: "0 0 14px rgb(221 214 254 / 0.45)",
              }}
            />
          </div>

          <div className="mt-3 flex justify-between font-mono text-[10px] tabular-nums text-ghost">
            <span>0:00</span>
            <span>29:21</span>
            <span>{duration}</span>
          </div>
        </div>
      </div>

      <div className="px-5 py-4 sm:px-6 sm:py-5">
        <p className="mb-3 text-[11px] font-medium tracking-wide text-ghost">
          Detected tracklist
        </p>
        <ul className="divide-y divide-white/[0.05]">
          {previewTracks.map((track, i) => (
            <TrackRow key={track.id} track={track} index={i + 1} active={i === 2} />
          ))}
        </ul>
        {tracks.length > previewTracks.length && (
          <p className="mt-3 text-center text-[11px] text-ghost">
            +{tracks.length - previewTracks.length} more after you analyze a set
          </p>
        )}
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3">
      <p className="text-[10px] font-medium uppercase tracking-wider text-ghost">{label}</p>
      <p className="mt-1 truncate font-[family-name:var(--font-syne)] text-base font-semibold text-white sm:text-lg">
        {value}
      </p>
      <p className="mt-0.5 text-[10px] text-ghost">{sub}</p>
    </div>
  );
}

function TrackRow({
  track,
  index,
  active,
}: {
  track: DetectedTrack;
  index: number;
  active?: boolean;
}) {
  return (
    <li
      className={`flex items-center gap-3 py-3 text-sm transition-colors sm:gap-4 ${
        active ? "-mx-2 rounded-lg bg-violet-500/[0.06] px-2 sm:-mx-3 sm:px-3" : ""
      }`}
    >
      <span className="w-5 shrink-0 font-mono text-[11px] tabular-nums text-ghost">
        {index.toString().padStart(2, "0")}
      </span>
      <span className="w-14 shrink-0 font-mono text-[11px] tabular-nums text-violet-300/90">
        {formatTimestamp(track.startSec)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-medium text-white">{track.title}</p>
        <p className="truncate text-xs text-mist">{track.artist}</p>
      </div>
      <div className="hidden shrink-0 gap-4 sm:flex">
        <span className="w-10 text-right font-mono text-xs text-mist">{track.bpm}</span>
        <span className="w-24 truncate text-xs text-ghost">{track.genre}</span>
        <span className="w-8 text-right font-mono text-xs text-violet-300/90">{track.key}</span>
      </div>
      <div className="flex shrink-0 flex-wrap justify-end gap-2 sm:hidden">
        <span className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-mist">
          {track.bpm} BPM
        </span>
        <span className="rounded bg-white/[0.04] px-1.5 py-0.5 text-[10px] text-ghost">{track.key}</span>
      </div>
      {active && (
        <span className="hidden h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400 sm:block" />
      )}
    </li>
  );
}
