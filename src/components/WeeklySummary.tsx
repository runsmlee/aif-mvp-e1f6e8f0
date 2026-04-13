import { useMemo, type ReactNode } from 'react';
import type { Habit, CompletionRecord } from '../types';
import { getWeekStart, getDatesForWeek, getToday } from '../utils/dates';
import { getBestStreak } from '../utils/streaks';

interface WeeklySummaryProps {
  habits: Habit[];
  completions: CompletionRecord[];
}

export function WeeklySummary({ habits, completions }: WeeklySummaryProps): ReactNode {
  const { thisWeekRate, comparison, bestStreak, insight } = useMemo(() => {
    const today = new Date();
    const thisWeekStart = getWeekStart(today);
    const lastWeekStart = new Date(thisWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    const thisWeekDates = getDatesForWeek(thisWeekStart);
    const lastWeekDates = getDatesForWeek(lastWeekStart);

    const todayStr = getToday();

    const countWeekCompletions = (dates: string[]): number => {
      const dateSet = new Set(dates);
      return completions.filter(c => dateSet.has(c.date)).length;
    };

    const thisWeekTotal = thisWeekDates
      .filter(d => d <= todayStr)
      .length * habits.length;
    const lastWeekTotal = lastWeekDates.length * habits.length;

    const thisWeekCount = countWeekCompletions(thisWeekDates);
    const lastWeekCount = countWeekCompletions(lastWeekDates);

    const thisWeekRateVal = thisWeekTotal > 0 ? Math.round((thisWeekCount / thisWeekTotal) * 100) : 0;
    const lastWeekRateVal = lastWeekTotal > 0 ? Math.round((lastWeekCount / lastWeekTotal) * 100) : 0;

    let comparisonLabel: string;
    let comparisonEmoji: string;
    if (thisWeekRateVal > lastWeekRateVal) {
      const diff = thisWeekRateVal - lastWeekRateVal;
      comparisonLabel = `${diff}% more consistent`;
      comparisonEmoji = '📈';
    } else if (thisWeekRateVal < lastWeekRateVal) {
      const diff = lastWeekRateVal - thisWeekRateVal;
      comparisonLabel = `${diff}% less consistent`;
      comparisonEmoji = '📉';
    } else {
      comparisonLabel = 'Same as last week';
      comparisonEmoji = '➡️';
    }

    const thisWeekCompletions = completions.filter(c => {
      const date = c.date;
      return date >= thisWeekDates[0] && date <= thisWeekDates[6];
    });

    const bestStreakVal = getBestStreak(
      habits.map(h => h.id),
      thisWeekCompletions
    );

    let insightText: string;
    if (thisWeekRateVal >= 90) {
      insightText = 'Outstanding consistency this week!';
    } else if (thisWeekRateVal >= 70) {
      insightText = `You're ${thisWeekRateVal}% consistent — great work!`;
    } else if (thisWeekRateVal >= 50) {
      insightText = `You're building momentum at ${thisWeekRateVal}% — keep going!`;
    } else if (thisWeekRateVal > 0) {
      insightText = 'Every check-in counts — you\'re on your way!';
    } else {
      insightText = 'Start this week strong with your first check-in';
    }

    return {
      thisWeekRate: thisWeekRateVal,
      lastWeekRate: lastWeekRateVal,
      comparison: `${comparisonEmoji} ${comparisonLabel}`,
      bestStreak: bestStreakVal,
      insight: insightText,
    };
  }, [habits, completions]);

  return (
    <div data-testid="weekly-summary" className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5 shadow-sm space-y-4">
      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">This Week</h3>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <div data-testid="week-rate" className="text-3xl font-bold text-brand-500 tracking-tight">
            {thisWeekRate}<span className="text-lg">%</span>
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">completion rate</div>
        </div>
        <div className="flex flex-col justify-center">
          <div data-testid="week-comparison" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {comparison}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">vs. last week</div>
        </div>
      </div>

      <div data-testid="week-best-streak" className="flex items-center justify-between py-3 border-t border-calm-100 dark:border-[#333]">
        <span className="text-sm text-gray-500 dark:text-gray-400">Best streak this week</span>
        <span className="text-lg font-bold text-brand-500 flex items-center gap-1">
          {bestStreak}
          {bestStreak >= 3 ? <span aria-hidden="true">🔥</span> : null}
        </span>
      </div>

      <p data-testid="week-insight" className="text-sm text-gray-400 dark:text-gray-500 leading-relaxed">
        {insight}
      </p>
    </div>
  );
}
