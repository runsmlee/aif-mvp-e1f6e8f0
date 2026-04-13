import { useMemo } from 'react';
import type { Habit, CompletionRecord, StreakInfo } from '../types';
import { calculateStreak, getBestStreak } from '../utils/streaks';

export function useStreaks(habits: Habit[], completions: CompletionRecord[]) {
  const streakMap = useMemo(() => {
    const map = new Map<string, StreakInfo>();
    for (const habit of habits) {
      map.set(habit.id, calculateStreak(habit.id, completions));
    }
    return map;
  }, [habits, completions]);

  const bestStreak = useMemo(() => {
    return getBestStreak(
      habits.map(h => h.id),
      completions
    );
  }, [habits, completions]);

  const getStreak = (habitId: string): StreakInfo => {
    return streakMap.get(habitId) ?? { current: 0, longest: 0, graceDaysUsed: 0 };
  };

  return { streakMap, bestStreak, getStreak };
}
