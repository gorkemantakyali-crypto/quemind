import type { DetectedTrack, SetAnalysis, SimilarTrack } from "./set-analysis";

const TRACK_TITLES = [
  "Neon Cathedral",
  "Subfloor Ritual",
  "Pulse District",
  "Glass Tunnel",
  "Violet Hour",
  "Phantom Lines",
  "Afterglow",
  "Nocturne",
  "Aurora Gate",
  "Black Marble",
  "Static Bloom",
  "Low Frequency",
  "Midnight Relay",
  "Obsidian Wave",
  "Cryo Chamber",
  "Horizon Line",
  "Deep Sequence",
  "Iron Bloom",
  "Phase Drift",
  "Carbon Sky",
  "Lunar Relay",
  "Echo Vault",
  "Night Transit",
  "Analog Dust",
  "Voltage Veil",
];

const ARTISTS = [
  "Recondite",
  "Tale Of Us",
  "Mind Against",
  "Adriatique",
  "Anyma",
  "Massano",
  "ARTBAT",
  "Stephan Jolk",
  "MIRA",
  "Charlotte de Witte",
  "Fadi Mohem",
  "Kobosil",
  "Ben Böhmer",
  "RÜFÜS DU SOL",
  "Monolink",
  "Boris Brejcha",
  "Paul Kalkbrenner",
  "Dixon",
  "Âme",
  "Rodrigo Deem",
  "Vex Arc",
  "Kael & The Static",
  "NOIR/FRAME",
  "Mirae",
];

const GENRES = [
  "Melodic Techno",
  "Deep Techno",
  "Progressive",
  "Peak Techno",
  "Minimal Techno",
  "Acid Techno",
  "Darkwave",
  "Organic House",
  "Hypnotic Techno",
];

const KEYS = ["Am", "Fm", "Dm", "Cm", "Gm", "Em", "Bm", "F#m", "Abm"];

const KEY_LABELS: Record<string, string> = {
  Am: "A minor",
  Fm: "F minor",
  Dm: "D minor",
  Cm: "C minor",
  Gm: "G minor",
  Em: "E minor",
  Bm: "B minor",
  "F#m": "F# minor",
  Abm: "Ab minor",
};

const VENUES = [
  "Boiler Room",
  "Cercle",
  "HÖR Berlin",
  "Essential Mix",
  "Time Warp",
  "Awakenings",
  "Printworks",
  "Tomorrowland",
];

function hashString(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 0xffffffff;
  };
}

function pick<T>(rng: () => number, items: T[]): T {
  return items[Math.floor(rng() * items.length)]!;
}

function pickAt<T>(items: T[], index: number): T {
  return items[index % items.length]!;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function buildSimilarTracks(
  rng: () => number,
  track: DetectedTrack,
  trackIndex: number,
): SimilarTrack[] {
  const baseArtist = track.artist.split(" & ")[0] ?? track.artist;

  return Array.from({ length: 3 }, (_, i) => {
    const match = 78 + Math.floor(rng() * 18);
    const bpmOffset = Math.floor(rng() * 5) - 2;
    return {
      id: `sim-${trackIndex}-${i}`,
      title: pick(rng, TRACK_TITLES),
      artist: rng() > 0.45 ? baseArtist : pick(rng, ARTISTS),
      match,
      bpm: Math.max(118, Math.min(135, track.bpm + bpmOffset)),
      genre: rng() > 0.35 ? track.genre : pick(rng, GENRES),
      key: rng() > 0.4 ? track.key : pick(rng, KEYS),
    };
  });
}

export function generateSetAnalysis(url: string): SetAnalysis {
  const seed = hashString(url.trim().toLowerCase());
  const rng = createRng(seed);

  const trackCount = 6 + (seed % 4);
  const durationSec = 2700 + (seed % 1500);
  const dominantGenre = pick(rng, GENRES);
  const dominantKey = pick(rng, KEYS);
  const avgBpm = 120 + (seed % 13);

  const tracks: DetectedTrack[] = [];
  let cursor = 0;

  for (let i = 0; i < trackCount; i++) {
    const slice = Math.floor(durationSec / trackCount);
    const jitter = Math.floor((rng() - 0.5) * slice * 0.18);
    const length = Math.max(180, slice + jitter);
    const endSec = i === trackCount - 1 ? durationSec : Math.min(durationSec, cursor + length);

    const titleIndex = (seed + i * 7) % TRACK_TITLES.length;
    const artistIndex = (seed + i * 11) % ARTISTS.length;
    const genreIndex = (seed + i * 5) % GENRES.length;
    const keyIndex = (seed + i * 3) % KEYS.length;

    tracks.push({
      id: String(i + 1),
      title: pickAt(TRACK_TITLES, titleIndex + Math.floor(rng() * 3)),
      artist: pickAt(ARTISTS, artistIndex + Math.floor(rng() * 2)),
      startSec: cursor,
      endSec,
      bpm: Math.max(118, Math.min(135, avgBpm + Math.floor(rng() * 7) - 3)),
      key: pickAt(KEYS, keyIndex),
      genre: rng() > 0.25 ? pickAt(GENRES, genreIndex) : dominantGenre,
      confidence: 91 + Math.floor(rng() * 9),
    });

    cursor = endSec;
  }

  const similarByTrackId: Record<string, SimilarTrack[]> = {};
  tracks.forEach((track, index) => {
    similarByTrackId[track.id] = buildSimilarTracks(rng, track, index);
  });

  const venue = pick(rng, VENUES);

  return {
    setTitle: `${venue} Session`,
    venue: pick(rng, ARTISTS),
    source: "YouTube · Live Mix",
    duration: formatDuration(durationSec),
    durationSec,
    bpm: avgBpm,
    genre: dominantGenre,
    key: KEY_LABELS[dominantKey] ?? `${dominantKey} minor`,
    waveformSeed: (seed % 10000) / 100,
    tracks,
    similarByTrackId,
  };
}
