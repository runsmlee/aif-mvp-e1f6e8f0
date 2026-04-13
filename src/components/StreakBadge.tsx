import type { ReactNode } from 'react';

interface StreakBadgeProps {
  streak: number;
  graceUsed?: number;
}

export function StreakBadge({ streak, graceUsed = 0 }: StreakBadgeProps): ReactNode {
  const showFire = streak >= 3;
  const showBadge = streak > 0;

  if (!showBadge) return null;

  return (
    <span
      data-testid="streak-badge"
      className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full transition-all duration-200 ${
        streak >= 7
          ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400'
          : streak >= 3
            ? 'bg-brand-100 text-brand-700 dark:bg-brand-500/15 dark:text-brand-400'
            : 'bg-calm-100 text-calm-500 dark:bg-[#333] dark:text-gray-400'
      }`}
      title={`${streak} day streak`}
    >
      {showFire && <span aria-hidden="true" className="text-[10px]">🔥</span>}
      <span data-testid="streak-value">{streak}d</span>
      {graceUsed > 0 && graceUsed < 2 && (
        <span
          data-testid="grace-indicator"
          className="text-[10px] text-amber-500 dark:text-amber-400"
          title="Grace period active"
        >
          ⏳
        </span>
      )}
    </span>
  );
}
