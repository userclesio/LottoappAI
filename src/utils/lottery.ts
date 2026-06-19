import type { GameType, DrawDate, GeneratedGame } from '../types';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}

export function getConfidenceLabel(score: number): string {
  if (score >= 90) return 'EXCELLENT';
  if (score >= 80) return 'VERY GOOD';
  if (score >= 70) return 'GOOD';
  if (score >= 60) return 'FAIR';
  return 'LOW';
}

export function getConfidenceColor(label: string): string {
  switch (label) {
    case 'EXCELLENT': return 'text-green-500';
    case 'VERY GOOD': return 'text-blue-600';
    case 'GOOD': return 'text-yellow-500';
    case 'FAIR': return 'text-orange-400';
    default: return 'text-red-500';
  }
}

function isoWeekKey(d: Date): string {
  const tmp = new Date(d);
  tmp.setHours(0, 0, 0, 0);
  tmp.setDate(tmp.getDate() + 4 - (tmp.getDay() || 7));
  const year = tmp.getFullYear();
  const week = Math.ceil(((+tmp - +new Date(year, 0, 1)) / 86400000 + 1) / 7);
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function getCurrentWeekKey(): string {
  return isoWeekKey(new Date());
}

export interface DrawWeek {
  weekKey: string;
  label: string; // e.g. "Week of Jun 23"
  dates: DrawDate[];
}

export function getUpcomingDrawDates(game: GameType): DrawDate[] {
  // PowerBall: Tuesday(2) + Friday(5) | SA Lotto: Wednesday(3) + Saturday(6)
  const drawDays = game === 'powerball' ? [2, 5] : [3, 6];
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const results: DrawDate[] = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // End date: 2 months from today
  const endDate = new Date(today);
  endDate.setMonth(endDate.getMonth() + 2);

  const cursor = new Date(today);
  cursor.setDate(cursor.getDate() + 1);

  let index = 0;
  while (cursor <= endDate) {
    if (drawDays.includes(cursor.getDay())) {
      const dd = String(cursor.getDate()).padStart(2, '0');
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const yy = String(cursor.getFullYear()).slice(2);
      const tag = index === 0 ? 'NEXT DRAW' : '';
      results.push({
        label: dayNames[cursor.getDay()],
        tag,
        dateString: `${dd}/${mm}/${yy}`,
        isoDate: cursor.toISOString().slice(0, 10),
      });
      index++;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return results;
}

export function groupDrawDatesByWeek(dates: DrawDate[]): DrawWeek[] {
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const map = new Map<string, DrawWeek>();

  for (const d of dates) {
    const dateObj = new Date(d.isoDate);
    const key = isoWeekKey(dateObj);

    if (!map.has(key)) {
      // Find Monday of this week for the label
      const mon = new Date(dateObj);
      mon.setDate(mon.getDate() - ((mon.getDay() + 6) % 7));
      map.set(key, {
        weekKey: key,
        label: `Week of ${monthNames[mon.getMonth()]} ${mon.getDate()}`,
        dates: [],
      });
    }
    map.get(key)!.dates.push(d);
  }

  return Array.from(map.values());
}

export function generateNumbers(game: GameType): GeneratedGame[] {
  return Array.from({ length: 3 }, (_, i) => {
    let mainNumbers: number[];
    let bonusNumber: number | null = null;

    if (game === 'powerball') {
      mainNumbers = shuffle(range(1, 50)).slice(0, 5).sort((a, b) => a - b);
      bonusNumber = Math.floor(Math.random() * 20) + 1;
    } else {
      mainNumbers = shuffle(range(1, 52)).slice(0, 6).sort((a, b) => a - b);
    }

    const confidenceScore = Math.floor(Math.random() * 36) + 60;
    return {
      gameNumber: i + 1,
      mainNumbers,
      bonusNumber,
      confidenceScore,
      confidenceLabel: getConfidenceLabel(confidenceScore),
    };
  });
}

export function getWinProbability(): number {
  return Math.random() * 20 + 20;
}
