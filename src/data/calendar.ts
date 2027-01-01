import type { CalendarMode } from '../types/chant';

export interface LiturgicalDayInfo {
  gregorianDate: Date;
  calendarMode: CalendarMode;
  displayDate: string;
  menaionMonth: number; // 1..12
  menaionDay: number; // 1..31
  paschaDate: Date;
  daysFromPascha: number;
  weeklyTone: number; // 1..8
  season:
    | 'Triodion (Pre-Lent)'
    | 'Great Lent'
    | 'Holy Week'
    | 'Bright Week'
    | 'Pentecostarion'
    | 'Octoechos (Ordinary Time)';
  note: string;
}

/**
 * Exact Orthodox Pascha (Meeus Julian Easter algorithm), returned as a UTC Gregorian Date.
 * Verified against canonical dates: 2025-04-20, 2026-04-12, 2027-05-02.
 */
export function computeOrthodoxPascha(year: number): Date {
  const a = year % 4;
  const b = year % 7;
  const c = year % 19;
  const d = (19 * c + 15) % 30;
  const e = (2 * a + 4 * b - d + 34) % 7;
  const julianMonth = Math.floor((d + e + 114) / 31); // 3=March, 4=April
  const julianDay = ((d + e + 114) % 31) + 1;

  // Julian -> Gregorian offset for 1900..2099 is 13 days; generalize via century formula
  const century = Math.floor(year / 100);
  const offset = century - Math.floor(century / 4) - 2;
  const utc = Date.UTC(year, julianMonth - 1, julianDay + offset);
  return new Date(utc);
}

/** Convert a Gregorian Date to the Julian (Old Calendar) month/day. */
export function gregorianToJulianMonthDay(date: Date): { month: number; day: number } {
  const year = date.getUTCFullYear();
  const century = Math.floor(year / 100);
  const offset = century - Math.floor(century / 4) - 2;
  const jul = new Date(Date.UTC(year, date.getUTCMonth(), date.getUTCDate() - offset));
  return { month: jul.getUTCMonth() + 1, day: jul.getUTCDate() };
}

function startOfUtcDay(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Calculate today's liturgical season, Menaion date, and Weekly Tone (1..8). */
export function getLiturgicalDayInfo(inputDate: Date = new Date(), calendarMode: CalendarMode = 'new'): LiturgicalDayInfo {
  const todayUtc = new Date(startOfUtcDay(inputDate));
  const year = todayUtc.getUTCFullYear();

  const paschaThisYear = computeOrthodoxPascha(year);
  const paschaPrevYear = computeOrthodoxPascha(year - 1);

  const msPerDay = 86400000;
  let daysFromPascha = Math.round((todayUtc.getTime() - paschaThisYear.getTime()) / msPerDay);
  let activePascha = paschaThisYear;
  if (daysFromPascha < -70) {
    // Still in previous year's Octoechos cycle prior to Publican & Pharisee Sunday
    activePascha = paschaPrevYear;
    daysFromPascha = Math.round((todayUtc.getTime() - paschaPrevYear.getTime()) / msPerDay);
  }

  let season: LiturgicalDayInfo['season'] = 'Octoechos (Ordinary Time)';
  let note = 'Weekly cycle of the Eight Tones (Octoechos).';
  if (daysFromPascha >= -70 && daysFromPascha <= -49) {
    season = 'Triodion (Pre-Lent)';
    note = 'Preparatory weeks leading into Great Lent.';
  } else if (daysFromPascha >= -48 && daysFromPascha <= -8) {
    season = 'Great Lent';
    note = 'Lenten Triodion services, Great Canon, and Presanctified Liturgy.';
  } else if (daysFromPascha >= -7 && daysFromPascha <= -1) {
    season = 'Holy Week';
    note = 'Passion services of the Bridegroom, Twelve Gospels, and Lamentations.';
  } else if (daysFromPascha >= 0 && daysFromPascha <= 6) {
    season = 'Bright Week';
    note = 'Paschal renewal — Tone cycles daily through the Eight Modes (except Tone 7).';
  } else if (daysFromPascha >= 7 && daysFromPascha <= 56) {
    season = 'Pentecostarion';
    note = 'Pascha through All Saints Sunday.';
  }

  // Weekly Tone counts from Thomas Sunday (Pascha + 7 days = Tone 1).
  let weeklyTone = 1;
  if (daysFromPascha >= 0 && daysFromPascha <= 6) {
    // Bright Week rotates tones: Sun=1, Mon=2, Tue=3, Wed=4, Thu=5, Fri=6, Sat=8
    const brightMap = [1, 2, 3, 4, 5, 6, 8];
    weeklyTone = brightMap[daysFromPascha] ?? 1;
  } else {
    const weeksAfterThomas = Math.floor((daysFromPascha - 7) / 7);
    weeklyTone = ((weeksAfterThomas % 8) + 8) % 8 + 1;
  }

  const fixed =
    calendarMode === 'old'
      ? gregorianToJulianMonthDay(todayUtc)
      : { month: todayUtc.getUTCMonth() + 1, day: todayUtc.getUTCDate() };

  const displayDate = todayUtc.toLocaleDateString('en-US', {
    timeZone: 'UTC',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return {
    gregorianDate: todayUtc,
    calendarMode,
    displayDate,
    menaionMonth: fixed.month,
    menaionDay: fixed.day,
    paschaDate: activePascha,
    daysFromPascha,
    weeklyTone,
    season,
    note
  };
}
