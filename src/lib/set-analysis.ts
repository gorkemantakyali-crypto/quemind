export type SimilarTrack = {
  id: string;
  title: string;
  artist: string;
  match: number;
  bpm: number;
  genre: string;
  key: string;
};

export type DetectedTrack = {
  id: string;
  title: string;
  artist: string;
  startSec: number;
  endSec: number;
  bpm: number;
  key: string;
  genre: string;
  confidence: number;
};

export type SetAnalysis = {
  setTitle: string;
  venue: string;
  source: string;
  duration: string;
  durationSec: number;
  bpm: number;
  genre: string;
  key: string;
  waveformSeed: number;
  tracks: DetectedTrack[];
  similarByTrackId: Record<string, SimilarTrack[]>;
};

export function formatTimestamp(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function waveformHeights(count: number, seed = 1): number[] {
  return Array.from({ length: count }, (_, i) => {
    const n = Math.sin(i * 0.31 + seed) * 0.5 + Math.cos(i * 0.17 + seed * 2) * 0.35;
    return 18 + ((n + 1) / 2) * 72;
  });
}

export function getTrackPosition(track: DetectedTrack, durationSec: number) {
  return {
    left: (track.startSec / durationSec) * 100,
    width: ((track.endSec - track.startSec) / durationSec) * 100,
    center: ((track.startSec + track.endSec) / 2 / durationSec) * 100,
  };
}
