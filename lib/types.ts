export interface Quote {
  id: string;
  text: string;
  author: string | null;
  source: string | null;
  category: string[];
  image_url: string | null;
  created_at: string;
  notes: string | null;
}

export const DEFAULT_CATEGORIES = [
  "Family",
  "Friends",
  "Work",
  "Technology",
  "Wisdom",
  "Life",
  "Philosophy",
  "Humor",
  "Love",
  "Nature",
] as const;
