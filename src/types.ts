export interface Habit {
  id: string;
  name: string;
  emoji: string;
  createdAt: string; // ISO date string
  order: number;
  reminderEnabled: boolean;
}

export interface CompletionRecord {
  habitId: string;
  date: string; // YYYY-MM-DD
  completedAt: string; // ISO timestamp
}

export interface StreakInfo {
  current: number;
  longest: number;
  graceDaysUsed: number; // 0, 1, or 2 (2 = broken)
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // HH:mm format
  habitReminders: Record<string, boolean>; // habitId -> enabled
}

export interface DayCompletion {
  date: string;
  completed: number;
  total: number;
}

export type ViewMode = 'dashboard' | 'heatmap' | 'settings';
