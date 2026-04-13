import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { WeeklySummary } from '../src/components/WeeklySummary';
import type { CompletionRecord, Habit } from '../src/types';

const habits: Habit[] = [
  { id: 'h1', name: 'Exercise', emoji: '🏋️', createdAt: '2025-01-01', order: 0, reminderEnabled: false },
  { id: 'h2', name: 'Read', emoji: '📖', createdAt: '2025-01-01', order: 1, reminderEnabled: false },
];

function makeCompletions(daysBack: number, completionsPerDay: number): CompletionRecord[] {
  const records: CompletionRecord[] = [];
  for (let i = 0; i < daysBack; i++) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    for (let j = 0; j < completionsPerDay && j < habits.length; j++) {
      records.push({
        habitId: habits[j].id,
        date: dateStr,
        completedAt: d.toISOString(),
      });
    }
  }
  return records;
}

describe('WeeklySummary', () => {
  it('renders without crash', () => {
    render(
      <WeeklySummary
        habits={habits}
        completions={[]}
      />
    );
  });

  it('displays current week completion rate as percentage', () => {
    const completions = makeCompletions(7, 2);
    render(
      <WeeklySummary
        habits={habits}
        completions={completions}
      />
    );
    expect(screen.getByTestId('week-rate')).toBeInTheDocument();
  });

  it('displays comparison vs previous week', () => {
    const completions = makeCompletions(14, 1);
    render(
      <WeeklySummary
        habits={habits}
        completions={completions}
      />
    );
    expect(screen.getByTestId('week-comparison')).toBeInTheDocument();
  });

  it('shows best streak maintained this week', () => {
    const completions = makeCompletions(7, 2);
    render(
      <WeeklySummary
        habits={habits}
        completions={completions}
      />
    );
    expect(screen.getByTestId('week-best-streak')).toBeInTheDocument();
  });

  it('shows one-line insight text', () => {
    const completions = makeCompletions(7, 2);
    render(
      <WeeklySummary
        habits={habits}
        completions={completions}
      />
    );
    expect(screen.getByTestId('week-insight')).toBeInTheDocument();
  });
});
