import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Habit } from '../types';

export function useHabits() {
  const [habits, setHabits] = useLocalStorage<Habit[]>('habits', []);

  const addHabit = useCallback((name: string, emoji: string) => {
    const newHabit: Habit = {
      id: `habit_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
      name,
      emoji,
      createdAt: new Date().toISOString(),
      order: habits.length,
      reminderEnabled: false,
    };
    setHabits(prev => [...prev, newHabit]);
    return newHabit;
  }, [habits.length, setHabits]);

  const removeHabit = useCallback((id: string) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  }, [setHabits]);

  const updateHabit = useCallback((id: string, updates: Partial<Pick<Habit, 'name' | 'emoji' | 'order' | 'reminderEnabled'>>) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
  }, [setHabits]);

  const reorderHabits = useCallback((fromIndex: number, toIndex: number) => {
    setHabits(prev => {
      const result = [...prev];
      const [removed] = result.splice(fromIndex, 1);
      result.splice(toIndex, 0, removed);
      return result.map((h, i) => ({ ...h, order: i }));
    });
  }, [setHabits]);

  return { habits, addHabit, removeHabit, updateHabit, reorderHabits };
}
