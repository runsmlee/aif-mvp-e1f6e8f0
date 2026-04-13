import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { HabitCard } from '../src/components/HabitCard';
import type { Habit } from '../src/types';

const mockHabit: Habit = {
  id: 'habit-1',
  name: 'Morning Meditation',
  emoji: '🧘',
  createdAt: '2025-01-01T00:00:00.000Z',
  order: 0,
  reminderEnabled: false,
};

describe('HabitCard', () => {
  it('renders without crash', () => {
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={0}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText('Morning Meditation')).toBeInTheDocument();
  });

  it('displays habit name and emoji icon', () => {
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={0}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText('Morning Meditation')).toBeInTheDocument();
    expect(screen.getByText('🧘')).toBeInTheDocument();
  });

  it('shows incomplete state by default (unchecked circle)', () => {
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={0}
        onToggle={() => {}}
      />
    );
    const button = screen.getByRole('button', { name: /mark morning meditation/i });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('tapping toggle marks habit as complete', () => {
    const onToggle = vi.fn();
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={0}
        onToggle={onToggle}
      />
    );
    const button = screen.getByRole('button', { name: /mark morning meditation/i });
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith('habit-1');
  });

  it('tapping toggle again marks habit as incomplete', () => {
    const onToggle = vi.fn();
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={true}
        streak={1}
        onToggle={onToggle}
      />
    );
    const button = screen.getByRole('button', { name: /unmark morning meditation/i });
    fireEvent.click(button);
    expect(onToggle).toHaveBeenCalledWith('habit-1');
  });

  it('displays current streak count', () => {
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={5}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText(/5/)).toBeInTheDocument();
  });

  it('streak count shows fire emoji for streaks >= 3 days', () => {
    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={false}
        streak={3}
        onToggle={() => {}}
      />
    );
    expect(screen.getByText(/🔥/)).toBeInTheDocument();
  });

  it('completion state persists after unmount/remount', () => {
    const { unmount } = render(
      <HabitCard
        habit={mockHabit}
        isCompleted={true}
        streak={1}
        onToggle={() => {}}
      />
    );
    const button = screen.getByRole('button', { name: /unmark morning meditation/i });
    expect(button).toHaveAttribute('aria-pressed', 'true');
    unmount();

    render(
      <HabitCard
        habit={mockHabit}
        isCompleted={true}
        streak={1}
        onToggle={() => {}}
      />
    );
    const rerenderedButton = screen.getByRole('button', { name: /unmark morning meditation/i });
    expect(rerenderedButton).toHaveAttribute('aria-pressed', 'true');
  });
});
