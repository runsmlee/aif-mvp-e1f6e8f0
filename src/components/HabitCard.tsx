import type { ReactNode } from 'react';
import type { Habit } from '../types';
import { StreakBadge } from './StreakBadge';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  streak: number;
  onToggle: (habitId: string) => void;
}

export function HabitCard({ habit, isCompleted, streak, onToggle }: HabitCardProps): ReactNode {
  const label = isCompleted
    ? `Unmark ${habit.name}`
    : `Mark ${habit.name}`;

  return (
    <div
      className={`group flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 animate-card-in ${
        isCompleted
          ? 'bg-brand-50/80 dark:bg-brand-500/10 border-brand-200 dark:border-brand-500/30 shadow-sm'
          : 'bg-white dark:bg-[#1e1e1e] border-calm-200 dark:border-[#333] hover:border-calm-300 dark:hover:border-[#444] hover:shadow-sm active:scale-[0.995]'
      }`}
    >
      <button
        onClick={() => onToggle(habit.id)}
        aria-pressed={isCompleted ? 'true' : 'false'}
        aria-label={label}
        className={`flex-shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1e1e1e] ${
          isCompleted
            ? 'bg-brand-500 border-brand-500 text-white shadow-sm shadow-brand-500/25 scale-100'
            : 'border-calm-300 dark:border-[#555] bg-white dark:bg-transparent hover:border-brand-400 dark:hover:border-brand-400 hover:bg-brand-50 dark:hover:bg-brand-500/10 active:scale-95'
        }`}
      >
        {isCompleted ? (
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="animate-check-pop" aria-hidden="true">
            <path d="M5 10l3 3 7-7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : null}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2.5">
          <span className="text-lg leading-none" aria-hidden="true">{habit.emoji}</span>
          <span className={`font-medium truncate transition-colors duration-200 ${
            isCompleted
              ? 'text-brand-700 dark:text-brand-300 line-through decoration-brand-300/50 dark:decoration-brand-400/30'
              : 'text-gray-800 dark:text-gray-200'
          }`}>
            {habit.name}
          </span>
        </div>
      </div>

      <StreakBadge streak={streak} />
    </div>
  );
}
