import type { HoursStructured, DayKey, Window } from './types';

const DAY_ORDER: DayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const DAY_LABEL: Record<DayKey, string> = {
  mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun',
};

export interface RomeNow {
  day: DayKey;
  minutes: number; // minutes since local midnight in Rome
}

/** Current weekday + minutes-since-midnight in Europe/Rome, regardless of device tz. */
export function romeNow(date: Date = new Date()): RomeNow {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Rome',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = get('weekday').toLowerCase().slice(0, 3) as DayKey;
  let hour = parseInt(get('hour'), 10);
  if (hour === 24) hour = 0; // some engines emit 24 at midnight
  const minute = parseInt(get('minute'), 10);
  return { day, minutes: hour * 60 + minute };
}

function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(':').map((n) => parseInt(n, 10));
  return h * 60 + m;
}

export type OpenStatus = 'open' | 'closed' | 'unknown' | 'always';

export interface OpenState {
  status: OpenStatus;
  /** closing time "HH:MM" when open */
  until?: string;
  /** next opening, human label e.g. "today 19:00" or "Tue 09:00" */
  opensLabel?: string;
}

function isWindows(h: HoursStructured): h is Record<DayKey, Window[]> {
  return !!h && !('always' in h);
}

/** Resolve open/closed state for a venue at the given Rome time. */
export function openState(hours: HoursStructured, now: RomeNow = romeNow()): OpenState {
  if (hours == null) return { status: 'unknown' };
  if ('always' in hours && hours.always) return { status: 'always' };
  if (!isWindows(hours)) return { status: 'unknown' };

  const today = hours[now.day] ?? [];
  for (const [open, close] of today) {
    const o = toMin(open);
    const c = toMin(close);
    if (now.minutes >= o && now.minutes < c) {
      return { status: 'open', until: close };
    }
  }

  // Not currently open — find the next opening within the next 7 days.
  const startIdx = DAY_ORDER.indexOf(now.day);
  for (let offset = 0; offset < 8; offset++) {
    const idx = (startIdx + offset) % 7;
    const day = DAY_ORDER[idx];
    const windows = hours[day] ?? [];
    for (const [open] of windows) {
      const o = toMin(open);
      if (offset === 0 && o <= now.minutes) continue; // already past today
      const label =
        offset === 0 ? `today ${open}` : offset === 1 ? `tomorrow ${open}` : `${DAY_LABEL[day]} ${open}`;
      return { status: 'closed', opensLabel: label };
    }
  }
  return { status: 'closed' };
}
