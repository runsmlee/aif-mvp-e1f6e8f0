import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Dashboard } from '../src/components/Dashboard';
import type { Habit, CompletionRecord } from '../src/types';

const habits: Habit[] = [
  { id: 'h1', name: 'Exercise', emoji: '🏋️', createdAt: '2025-01-01T00:00:00.000Z', order: 0, reminderEnabled: false },
  { id: 'h2', name: 'Read', emoji: '📖', createdAt: '2025-01-01T00:00:00.000Z', order: 1, reminderEnabled: false },
  { id: 'h3', name: 'Meditate', emoji: '🧘', createdAt: '2025-01-01T00:00:00.000Z', order: 2, reminderEnabled: false },
];

const today = new Date().toISOString().split('T')[0];

const completions: CompletionRecord[] = [
  { habitId: 'h1', date: today, completedAt: new Date().toISOString() },
  { habitId: 'h2', date: today, completedAt: new Date().toISOString() },
];

describe('Dashboard', () => {
  it('renders without crash', () => {
    render(
      <Dashboard
        habits={[]}
        completions={[]}
        onToggle={() => {}}
      />
    );
  });

  it('shows today date and greeting', () => {
    render(
      <Dashboard
        habits={habits}
        completions={[]}
        onToggle={() => {}}
      />
    );
    const dateText = screen.getByTestId('today-date');
    expect(dateText).toBeInTheDocument();
  });

  it('displays total habit count', () => {
    render(
      <Dashboard
        habits={habits}
        completions={[]}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText(/3 habits/i)).toBeInTheDocument();
  });

  it('displays today completion count as fraction', () => {
    render(
      <Dashboard
        habits={habits}
        completions={completions}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText(/2\/3/)).toBeInTheDocument();
  });

  it('displays overall completion percentage', () => {
    render(
      <Dashboard
        habits={habits}
        completions={completions}
        onToggle={() => {}}
      />
    );
    // 2/3 ≈ 67%
    expect(screen.getByText(/67%/)).toBeInTheDocument();
  });

  it('displays best active streak across all habits', () => {
    render(
      <Dashboard
        habits={habits}
        completions={completions}
        onToggle={() => {}}
      />
    );
    expect(screen.getByTestId('best-streak')).toBeInTheDocument();
  });

  it('shows motivational micro-copy that changes based on completion state', () => {
    render(
      <Dashboard
        habits={habits}
        completions={[]}
        onToggle={() => {}}
      />
    );
    expect(screen.getByTestId('motivation-text')).toBeInTheDocument();
  });

  it('shows "All done!" message when all habits are checked for today', () => {
    const allDone: CompletionRecord[] = habits.map(h => ({
      habitId: h.id,
      date: today,
      completedAt: new Date().toISOString(),
    }));
    render(
      <Dashboard
        habits={habits}
        completions={allDone}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText(/all done/i)).toBeInTheDocument();
  });
});
