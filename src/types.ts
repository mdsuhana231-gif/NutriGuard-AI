export type RoleMode = 'individual' | 'guardian';

export type FlowLevel = 'none' | 'light' | 'medium' | 'heavy';

export type MoodType = 'Calm' | 'Sensitive' | 'Anxious' | 'Energetic' | 'Tired';

export type SymptomType =
  | 'Cramps'
  | 'Fatigue'
  | 'Headache'
  | 'Bloating'
  | 'Mood changes'
  | 'Acne'
  | 'Backache'
  | 'Tender Breasts';

export type SymptomSeverity = 'Mild' | 'Moderate' | 'Severe';

export interface SymptomEntry {
  id: string;
  type: SymptomType;
  severity: SymptomSeverity;
}

export interface PeriodRecord {
  id: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  flow: FlowLevel;
  symptoms: SymptomEntry[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Ingredient {
  id: string;
  name: string;
  amount: number | string;
  unit: string;
  category: string;
  status: 'safe' | 'review' | 'warning';
  warningReason?: string;
  description: string;
}

export interface Supplement {
  id: string;
  name: string;
  brand: string;
  category: string; // e.g. 'Multivitamin', 'Protein', 'Vitamin', 'Mineral'
  type: string; // e.g. 'Daily Use', 'Post-workout'
  dosage: string; // e.g. '500mg • Morning'
  description: string;
  imageUrl?: string;
  status: 'safe' | 'review' | 'warning';
  takenToday: boolean;
  takenAt?: string;
  nextDue?: string;
  ingredients: Ingredient[];
  duplicateWarnings?: string[];
}

export interface DailyLog {
  date: string; // YYYY-MM-DD
  flow: FlowLevel;
  cramps: number; // 0-3 (None, Mild, Mod, Sev)
  fatigue: number; // 0-3 (None, Mild, Mod, Sev)
  mood: MoodType;
  notes?: string;
  supplementsTaken: string[]; // supplement IDs
}

export interface CycleInfo {
  currentDay: number;
  totalCycleDays: number;
  phase: 'Menstrual' | 'Follicular' | 'Ovulation' | 'Luteal';
  phaseDescription: string;
  fertileChance: 'Low' | 'Medium' | 'High';
  periodDates: number[]; // Days of current month that are actual period days
  fertileDates: number[]; // Days of current month in fertile window
  currentMonth: string; // e.g. 'August 2026'
  trendSummary: string;
  lastPeriodStart?: string; // YYYY-MM-DD
  lastPeriodEnd?: string; // YYYY-MM-DD
  nextPredictedStart?: string; // YYYY-MM-DD
  nextPredictedEnd?: string; // YYYY-MM-DD
  averageCycleLength: number;
  averagePeriodDuration: number;
  hasEnoughData: boolean;
}

export interface GuardianConnection {
  id: string;
  guardianName: string;
  guardianEmail: string;
  guardianCode: string;
  connectedAt: string;
  status: 'pending' | 'approved' | 'declined';
}

export interface AccessLog {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: 'access' | 'sync' | 'alert';
  severity?: 'normal' | 'warning' | 'info';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  guardianCode: string;
  role: RoleMode;
  connectedGuardians: GuardianConnection[];
  pendingRequests: GuardianConnection[];
}

export interface InteractionReport {
  summary: string;
  duplicates: { ingredient: string; count: number; sources: string[] }[];
  warnings: { title: string; detail: string; severity: 'low' | 'moderate' | 'high' }[];
  recommendations: string[];
}

