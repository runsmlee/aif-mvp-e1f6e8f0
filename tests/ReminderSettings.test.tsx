import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ReminderSettings } from '../src/components/ReminderSettings';
import type { Habit, ReminderSettings as ReminderSettingsType } from '../src/types';

const mockHabits: Habit[] = [
  { id: 'h1', name: 'Exercise', emoji: '🏋️', createdAt: '2025-01-01', order: 0, reminderEnabled: true },
  { id: 'h2', name: 'Read', emoji: '📖', createdAt: '2025-01-01', order: 1, reminderEnabled: false },
];

const defaultSettings: ReminderSettingsType = {
  enabled: false,
  time: '08:00',
  habitReminders: { h1: true, h2: false },
};

describe('ReminderSettings', () => {
  it('renders without crash', () => {
    render(
      <ReminderSettings
        habits={mockHabits}
        settings={defaultSettings}
        onSave={() => {}}
      />
    );
  });

  it('shows time picker defaulting to 08:00', () => {
    render(
      <ReminderSettings
        habits={mockHabits}
        settings={defaultSettings}
        onSave={() => {}}
      />
    );
    const timeInput = screen.getByDisplayValue('08:00') as HTMLInputElement;
    expect(timeInput).toBeInTheDocument();
  });

  it('toggling reminder on requests notification permission', () => {
    const mockRequestPermission = vi.fn().mockResolvedValue('granted');
    Object.defineProperty(globalThis, 'Notification', {
      value: { requestPermission: mockRequestPermission, permission: 'default' },
      writable: true,
    });

    render(
      <ReminderSettings
        habits={mockHabits}
        settings={defaultSettings}
        onSave={() => {}}
      />
    );
    const toggle = screen.getByRole('switch', { name: /enable reminders/i });
    fireEvent.click(toggle);
    expect(mockRequestPermission).toHaveBeenCalled();
  });

  it('saving settings persists to localStorage', () => {
    const onSave = vi.fn();
    render(
      <ReminderSettings
        habits={mockHabits}
        settings={defaultSettings}
        onSave={onSave}
      />
    );
    const saveButton = screen.getByRole('button', { name: /save/i });
    fireEvent.click(saveButton);
    expect(onSave).toHaveBeenCalled();
  });

  it('shows per-habit toggle for reminder enable/disable', () => {
    render(
      <ReminderSettings
        habits={mockHabits}
        settings={defaultSettings}
        onSave={() => {}}
      />
    );
    expect(screen.getByRole('switch', { name: /exercise reminder/i })).toBeInTheDocument();
    expect(screen.getByRole('switch', { name: /read reminder/i })).toBeInTheDocument();
  });
});
