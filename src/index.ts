// ── Shared Types ─────────────────────────────────────────
export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
  emoji: string;
  highlight?: boolean;
}

export interface GuestbookMessage {
  id: string;
  name: string;
  message: string;
  emoji: string;
  timestamp: string;
}
