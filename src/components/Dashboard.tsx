import { type ReactNode, useMemo } from 'react';
import type { Habit, CompletionRecord } from '../types';
import { HabitCard } from './HabitCard';
import { getToday, getGreeting } from '../utils/dates';
import { useStreaks } from '../hooks/useStreaks';
import { formatDisplayDate } from '../utils/dates';

interface DashboardProps {
  habits: Habit[];
  completions: CompletionRecord[];
  onToggle: (habitId: string) => void;
}

export function Dashboard({ habits, completions, onToggle }: DashboardProps): ReactNode {
  const today = getToday();
  const { bestStreak, getStreak } = useStreaks(habits, completions);

  const todayCompletions = useMemo(
    () => completions.filter(c => c.date === today),
    [completions, today]
  );

  const completedHabitIds = useMemo(
    () => new Set(todayCompletions.map(c => c.habitId)),
    [todayCompletions]
  );

  const completedCount = todayCompletions.length;
  const totalCount = habits.length;
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const allDone = totalCount > 0 && completedCount === totalCount;

  const motivationText = useMemo(() => {
    if (habits.length === 0) return 'Add your first habit to get started';
    if (allDone) return 'All done! Perfect day.';
    if (percentage >= 75) return 'Almost there — keep going!';
    if (percentage >= 50) return 'Great progress today';
    if (percentage > 0) return 'Good start — keep it up';
    return 'Start your day with a check-in';
  }, [allDone, percentage, habits.length]);

  return (
    <div data-testid="dashboard" className="space-y-6">
      {/* Header */}
      <div className="space-y-1.5">
        <p data-testid="today-date" className="text-sm font-medium text-gray-400 dark:text-gray-500 tracking-wide uppercase">
          {formatDisplayDate(today)}
        </p>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-50 tracking-tight leading-tight">
          {getGreeting()}
        </h1>
      </div>

      {/* Stats Card with Progress */}
      <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5 shadow-sm">
        <div className="flex items-end justify-between mb-4">
          <div>
            <span className="text-3xl font-bold text-gray-900 dark:text-gray-50 tracking-tight">
              {completedCount}<span className="text-gray-300 dark:text-gray-600 font-normal">/{totalCount}</span>
            </span>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">habits today</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-brand-500">{percentage}%</span>
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{allDone ? 'complete' : 'progress'}</p>
          </div>
        </div>
        {/* Progress bar */}
        <div className="h-2 bg-calm-100 dark:bg-[#333] rounded-full overflow-hidden" role="progressbar" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100} aria-label={`${percentage}% complete`}>
          <div
            className={`h-full rounded-full transition-all duration-500 ease-out ${allDone ? 'bg-green-500' : 'bg-brand-500'} animate-progress-fill`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Streak & Motivation Row */}
      <div className="grid grid-cols-2 gap-3">
        <div data-testid="best-streak" className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-4 flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Best streak</span>
          <span className="text-xl font-bold text-brand-500 flex items-center gap-1">
            {bestStreak}
            {bestStreak >= 3 ? <span aria-hidden="true">🔥</span> : null}
          </span>
        </div>
        <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-4 flex items-center justify-between">
          <span className="text-sm text-gray-500 dark:text-gray-400">Active</span>
          <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {habits.filter(h => getStreak(h.id).current > 0).length}
          </span>
        </div>
      </div>

      {/* Motivation */}
      <p data-testid="motivation-text" className="text-center text-sm text-gray-400 dark:text-gray-500">
        {motivationText}
      </p>

      {/* Habit List */}
      <div className="space-y-2.5">
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            habit={habit}
            isCompleted={completedHabitIds.has(habit.id)}
            streak={getStreak(habit.id).current}
            onToggle={onToggle}
          />
        ))}
      </div>
    </div>
  );
}
