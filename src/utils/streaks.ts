import type { StreakInfo, CompletionRecord } from '../types';
import { getToday, getDaysAgo, getDayDifference } from './dates';

const GRACE_PERIOD = 2;

export function calculateStreak(
  habitId: string,
  completions: CompletionRecord[]
): StreakInfo {
  const habitCompletions = completions
    .filter(c => c.habitId === habitId)
    .map(c => c.date)
    .sort()
    .reverse();

  const uniqueDates = [...new Set(habitCompletions)];
  if (uniqueDates.length === 0) {
    return { current: 0, longest: 0, graceDaysUsed: 0 };
  }

  const today = getToday();
  const yesterday = getDaysAgo(1);

  // Determine starting point
  let startDate: string;
  let graceUsed = 0;

  if (uniqueDates.includes(today)) {
    startDate = today;
    graceUsed = 0;
  } else if (uniqueDates.includes(yesterday)) {
    startDate = yesterday;
    graceUsed = 0;
  } else {
    // Check how many days since last completion
    const lastCompletion = uniqueDates[0];
    const daysSince = getDayDifference(today, lastCompletion);
    if (daysSince <= GRACE_PERIOD) {
      startDate = lastCompletion;
      graceUsed = daysSince;
    } else {
      // Streak broken
      return { current: 0, longest: computeLongestStreak(uniqueDates), graceDaysUsed: GRACE_PERIOD };
    }
  }

  // Count consecutive days backwards from startDate
  let streak = 0;
  let checkDate = startDate;
  const completionSet = new Set(uniqueDates);

  while (true) {
    if (completionSet.has(checkDate)) {
      streak++;
      const d = new Date(checkDate);
      d.setDate(d.getDate() - 1);
      checkDate = d.toISOString().split('T')[0];
    } else {
      break;
    }
  }

  const longest = computeLongestStreak(uniqueDates);

  return {
    current: streak,
    longest: Math.max(longest, streak),
    graceDaysUsed: graceUsed,
  };
}

function computeLongestStreak(sortedDatesDesc: string[]): number {
  if (sortedDatesDesc.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < sortedDatesDesc.length; i++) {
    const diff = getDayDifference(sortedDatesDesc[i - 1], sortedDatesDesc[i]);
    if (diff === 1) {
      current++;
      longest = Math.max(longest, current);
    } else if (diff > 1) {
      current = 1;
    }
    // diff === 0 means same day, skip
  }

  return longest;
}

export function getBestStreak(
  habitIds: string[],
  completions: CompletionRecord[]
): number {
  let best = 0;
  for (const id of habitIds) {
    const info = calculateStreak(id, completions);
    best = Math.max(best, info.current);
  }
  return best;
}
