"use client";

import { savedSets } from "@/lib/tracks";

export function TracklistPreview() {
  return (
    <section id="library" className="relative px-6 pb-32 pt-16 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h2 className="font-[family-name:var(--font-syne)] text-2xl font-semibold tracking-tight text-white">
            Your analyzed sets
          </h2>
          <p className="mt-2 text-sm text-mist">
            Full tracklists, cue points, and harmonic data — ready to export to Rekordbox or Serato.
          </p>
        </div>

        <div className="space-y-2">
          {savedSets.map((set) => (
            <article
              key={set.id}
              className="elegant-panel group flex cursor-default items-center gap-4 rounded-xl p-4 transition-colors hover:border-violet-500/20"
            >
              <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-white/[0.06] bg-violet-500/[0.06] font-mono text-[10px] leading-tight text-violet-300/90">
                <span className="text-sm font-semibold text-white">{set.trackCount}</span>
                <span className="text-ghost">trks</span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate font-medium text-white">{set.title}</h3>
                <p className="truncate text-sm text-mist">{set.dj}</p>
              </div>

              <div className="hidden shrink-0 gap-6 sm:flex">
                <Meta label="BPM" value={String(set.bpm)} />
                <Meta label="Genre" value={set.genre} wide />
                <Meta label="Key" value={set.key} />
              </div>

              <div className="shrink-0 text-right">
                <p className="font-mono text-xs tabular-nums text-mist">{set.duration}</p>
                <p className="mt-0.5 text-[10px] text-ghost">{set.analyzedAt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meta({
  label,
  value,
  wide,
}: {
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div className={wide ? "w-28" : "w-12"}>
      <p className="text-[10px] text-ghost">{label}</p>
      <p className="truncate text-xs font-medium text-white">{value}</p>
    </div>
  );
}
