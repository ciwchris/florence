export type Source = 'original' | 'added';
export type Category = 'sight' | 'food' | 'wine' | 'restaurant' | 'daytrip';

export type DayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
export type Window = [string, string];
export type HoursStructured =
  | Record<DayKey, Window[]>
  | { always: true }
  | null;

export interface Place {
  id: string;
  name: string;
  source: Source;
  type: string;
  category: Category;
  neighborhood: string;
  address: string;
  coords: { lat: number; lng: number };
  hours: string;
  hours_structured: HoursStructured;
  days_closed: string;
  reservation: string;
  cost: string;
  duration_min: number | null;
  getting_there?: string;
  mood_tags: string[];
  best_time: string;
  why: string;
  notes: string;
  official_url: string;
  verify: string;
}

export interface PlacesFile {
  meta: Record<string, unknown>;
  items: Place[];
}
