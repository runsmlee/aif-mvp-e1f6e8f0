import { useCallback, useMemo } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { CompletionRecord, DayCompletion } from '../types';
import { getToday } from '../utils/dates';

export function useCompletions() {
  const [completions, setCompletions] = useLocalStorage<CompletionRecord[]>('completions', []);

  const today = getToday();

  const toggleCompletion = useCallback((habitId: string) => {
    setCompletions(prev => {
      const existing = prev.find(c => c.habitId === habitId && c.date === today);
      if (existing) {
        return prev.filter(c => c !== existing);
      }
      return [...prev, { habitId, date: today, completedAt: new Date().toISOString() }];
    });
  }, [today, setCompletions]);

  const isCompletedToday = useCallback((habitId: string): boolean => {
    return completions.some(c => c.habitId === habitId && c.date === today);
  }, [completions, today]);

  const todayCompletions = useMemo(() => {
    return completions.filter(c => c.date === today);
  }, [completions, today]);

  const getCompletionsForDate = useCallback((date: string): CompletionRecord[] => {
    return completions.filter(c => c.date === date);
  }, [completions]);

  const getDayCompletions = useCallback((days: number): DayCompletion[] => {
    const result: DayCompletion[] = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const dayRecords = completions.filter(c => c.date === dateStr);
      const uniqueHabits = new Set(dayRecords.map(c => c.habitId));
      result.push({
        date: dateStr,
        completed: uniqueHabits.size,
        total: 0, // Will be filled by component
      });
    }
    return result;
  }, [completions]);

  return {
    completions,
    toggleCompletion,
    isCompletedToday,
    todayCompletions,
    getCompletionsForDate,
    getDayCompletions,
  };
}
