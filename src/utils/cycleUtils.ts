import { PeriodRecord, CycleInfo, SymptomEntry } from '../types';

const STORAGE_KEY_PERIODS = 'nutriguard_period_records_v2';
const DEFAULT_CYCLE_LENGTH = 28;
const DEFAULT_PERIOD_DURATION = 5;

/**
 * Format a Date object as YYYY-MM-DD using local time
 */
export function formatDateISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Parse a YYYY-MM-DD string into a local Date object
 */
export function parseDateISO(dateStr: string): Date {
  if (!dateStr || !dateStr.includes('-')) {
    return new Date();
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/**
 * Format YYYY-MM-DD for human display (e.g. "August 5, 2026")
 */
export function formatDisplayDate(dateStr: string | undefined | null): string {
  if (!dateStr) return 'Not recorded';
  const d = parseDateISO(dateStr);
  if (isNaN(d.getTime())) return 'Invalid date';
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Format YYYY-MM-DD short (e.g. "Aug 5")
 */
export function formatShortDate(dateStr: string | undefined | null): string {
  if (!dateStr) return '';
  const d = parseDateISO(dateStr);
  if (isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Calculate duration in days between start and end date inclusive
 */
export function calculateDurationDays(startDateStr: string, endDateStr: string): number {
  const start = parseDateISO(startDateStr);
  const end = parseDateISO(endDateStr);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return diffDays > 0 ? diffDays : 0;
}

/**
 * Validate period start and end dates
 */
export function validatePeriodDates(startDateStr: string, endDateStr: string): { valid: boolean; error?: string } {
  if (!startDateStr) {
    return { valid: false, error: 'Please select a period start date.' };
  }
  if (!endDateStr) {
    return { valid: false, error: 'Please select a period end date.' };
  }
  const start = parseDateISO(startDateStr);
  const end = parseDateISO(endDateStr);

  if (end.getTime() < start.getTime()) {
    return { valid: false, error: 'Period end date cannot be before the start date.' };
  }

  return { valid: true };
}

/**
 * Generate initial relative demo period records based on current runtime date
 */
export function getInitialDefaultPeriods(): PeriodRecord[] {
  const today = new Date();
  
  // Last period: started 5 days ago, ended 1 day ago
  const p1Start = new Date(today);
  p1Start.setDate(today.getDate() - 5);
  const p1End = new Date(p1Start);
  p1End.setDate(p1Start.getDate() + 4);

  // Previous period: started 33 days ago (28 days before p1Start)
  const p2Start = new Date(p1Start);
  p2Start.setDate(p1Start.getDate() - 28);
  const p2End = new Date(p2Start);
  p2End.setDate(p2Start.getDate() + 4);

  return [
    {
      id: 'period_' + p1Start.getTime(),
      startDate: formatDateISO(p1Start),
      endDate: formatDateISO(p1End),
      flow: 'medium',
      symptoms: [
        { id: 's1', type: 'Cramps', severity: 'Mild' },
        { id: 's2', type: 'Fatigue', severity: 'Mild' },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 'period_' + p2Start.getTime(),
      startDate: formatDateISO(p2Start),
      endDate: formatDateISO(p2End),
      flow: 'heavy',
      symptoms: [
        { id: 's3', type: 'Cramps', severity: 'Moderate' },
      ],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];
}

/**
 * Load periods from localStorage or initialize with runtime defaults
 */
export function loadSavedPeriods(): PeriodRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY_PERIODS);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.sort((a, b) => b.startDate.localeCompare(a.startDate));
      }
    }
  } catch (err) {
    console.error('Error loading saved period records:', err);
  }
  const defaults = getInitialDefaultPeriods();
  savePeriodsToStorage(defaults);
  return defaults;
}

/**
 * Save periods to localStorage
 */
export function savePeriodsToStorage(records: PeriodRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY_PERIODS, JSON.stringify(records));
  } catch (err) {
    console.error('Error saving period records:', err);
  }
}

/**
 * Calculate average cycle length from historical records
 */
export function calculateAverageCycleLength(records: PeriodRecord[]): number {
  if (records.length < 2) {
    return DEFAULT_CYCLE_LENGTH;
  }
  // Sort ascending by start date
  const sorted = [...records].sort((a, b) => a.startDate.localeCompare(b.startDate));
  let totalDiff = 0;
  let count = 0;

  for (let i = 1; i < sorted.length; i++) {
    const prevStart = parseDateISO(sorted[i - 1].startDate);
    const currStart = parseDateISO(sorted[i].startDate);
    const diffDays = Math.round((currStart.getTime() - prevStart.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays >= 18 && diffDays <= 45) { // reasonable cycle bounds
      totalDiff += diffDays;
      count++;
    }
  }

  return count > 0 ? Math.round(totalDiff / count) : DEFAULT_CYCLE_LENGTH;
}

/**
 * Calculate average period duration in days
 */
export function calculateAveragePeriodDuration(records: PeriodRecord[]): number {
  if (records.length === 0) return DEFAULT_PERIOD_DURATION;
  const total = records.reduce((acc, r) => acc + calculateDurationDays(r.startDate, r.endDate), 0);
  return Math.round(total / records.length) || DEFAULT_PERIOD_DURATION;
}

/**
 * Build dynamic CycleInfo object from list of saved period records
 */
export function computeCycleInfo(
  records: PeriodRecord[],
  targetDate: Date = new Date()
): CycleInfo {
  const sortedRecords = [...records].sort((a, b) => b.startDate.localeCompare(a.startDate));
  const hasEnoughData = sortedRecords.length > 0;
  
  const avgCycleLength = calculateAverageCycleLength(sortedRecords);
  const avgPeriodDuration = calculateAveragePeriodDuration(sortedRecords);

  const monthNameYear = targetDate.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  if (!hasEnoughData) {
    return {
      currentDay: 1,
      totalCycleDays: avgCycleLength,
      phase: 'Follicular',
      phaseDescription: 'Start logging your period to see phase insights',
      fertileChance: 'Low',
      periodDates: [],
      fertileDates: [],
      currentMonth: monthNameYear,
      trendSummary: 'No cycle history logged yet.',
      averageCycleLength: avgCycleLength,
      averagePeriodDuration: avgPeriodDuration,
      hasEnoughData: false,
    };
  }

  const latestPeriod = sortedRecords[0];
  const lastStart = parseDateISO(latestPeriod.startDate);
  const today = new Date(targetDate.getFullYear(), targetDate.getMonth(), targetDate.getDate());

  // Current cycle day: 1-indexed relative to latest period start date
  const diffTime = today.getTime() - lastStart.getTime();
  let currentDay = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  if (currentDay < 1) currentDay = 1;

  // Predict Next Period
  const nextStart = new Date(lastStart);
  nextStart.setDate(lastStart.getDate() + avgCycleLength);
  const nextEnd = new Date(nextStart);
  nextEnd.setDate(nextStart.getDate() + avgPeriodDuration - 1);

  const nextPredictedStart = formatDateISO(nextStart);
  const nextPredictedEnd = formatDateISO(nextEnd);

  // Determine current phase based on current cycle day & cycle length
  let phase: 'Menstrual' | 'Follicular' | 'Ovulation' | 'Luteal' = 'Follicular';
  let phaseDescription = 'Follicular Phase';
  let fertileChance: 'Low' | 'Medium' | 'High' = 'Low';

  const periodDuration = calculateDurationDays(latestPeriod.startDate, latestPeriod.endDate) || avgPeriodDuration;

  if (currentDay <= periodDuration) {
    phase = 'Menstrual';
    phaseDescription = 'Menstrual Phase';
    fertileChance = 'Low';
  } else if (currentDay < avgCycleLength - 14 - 3) {
    phase = 'Follicular';
    phaseDescription = 'Estrogen rising • Energy building';
    fertileChance = 'Low';
  } else if (currentDay <= avgCycleLength - 14 + 2) {
    phase = 'Ovulation';
    phaseDescription = 'Ovulation approaching • Peak fertility window';
    fertileChance = 'High';
  } else {
    phase = 'Luteal';
    phaseDescription = 'Luteal Phase • Progesterone dominant';
    fertileChance = 'Low';
  }

  // Calculate day numbers of the target month for period and fertile window
  const currentMonthPeriodDays: number[] = [];
  const currentMonthFertileDays: number[] = [];

  const targetYear = targetDate.getFullYear();
  const targetMonth = targetDate.getMonth(); // 0-11

  // Collect actual period days for target month
  records.forEach((r) => {
    const s = parseDateISO(r.startDate);
    const e = parseDateISO(r.endDate);
    for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 1)) {
      if (d.getFullYear() === targetYear && d.getMonth() === targetMonth) {
        currentMonthPeriodDays.push(d.getDate());
      }
    }
  });

  // Calculate fertile window for current cycle (approx days 12-16)
  const fertileStartDay = Math.max(1, avgCycleLength - 16);
  const fertileEndDay = Math.min(avgCycleLength, avgCycleLength - 11);

  for (let day = fertileStartDay; day <= fertileEndDay; day++) {
    const fertileDate = new Date(lastStart);
    fertileDate.setDate(lastStart.getDate() + (day - 1));
    if (fertileDate.getFullYear() === targetYear && fertileDate.getMonth() === targetMonth) {
      currentMonthFertileDays.push(fertileDate.getDate());
    }
  }

  const trendSummary = `Regular average cycle of ${avgCycleLength} days recorded. Next period expected on ${formatDisplayDate(nextPredictedStart)}.`;

  return {
    currentDay,
    totalCycleDays: avgCycleLength,
    phase,
    phaseDescription,
    fertileChance,
    periodDates: Array.from(new Set(currentMonthPeriodDays)),
    fertileDates: Array.from(new Set(currentMonthFertileDays)),
    currentMonth: monthNameYear,
    trendSummary,
    lastPeriodStart: latestPeriod.startDate,
    lastPeriodEnd: latestPeriod.endDate,
    nextPredictedStart,
    nextPredictedEnd,
    averageCycleLength: avgCycleLength,
    averagePeriodDuration: avgPeriodDuration,
    hasEnoughData: true,
  };
}
