export type SavedSet = {
  id: string;
  title: string;
  dj: string;
  duration: string;
  trackCount: number;
  bpm: number;
  genre: string;
  key: string;
  analyzedAt: string;
};

export const savedSets: SavedSet[] = [
  {
    id: "1",
    title: "Boiler Room Berlin",
    dj: "MIRA",
    duration: "58:42",
    trackCount: 24,
    bpm: 126,
    genre: "Melodic Techno",
    key: "Fm",
    analyzedAt: "2h ago",
  },
  {
    id: "2",
    title: "Essential Mix",
    dj: "Charlotte de Witte",
    duration: "1:58:00",
    trackCount: 31,
    bpm: 132,
    genre: "Techno",
    key: "Am",
    analyzedAt: "Yesterday",
  },
  {
    id: "3",
    title: "Cercle Odyssey",
    dj: "Tale Of Us",
    duration: "1:12:30",
    trackCount: 18,
    bpm: 122,
    genre: "Progressive",
    key: "Dm",
    analyzedAt: "3d ago",
  },
  {
    id: "4",
    title: "HÖR Berlin",
    dj: "Fadi Mohem",
    duration: "1:04:15",
    trackCount: 16,
    bpm: 128,
    genre: "Peak Techno",
    key: "Cm",
    analyzedAt: "1w ago",
  },
];
