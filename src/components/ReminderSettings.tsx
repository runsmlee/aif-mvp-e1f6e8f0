import { useState, type ReactNode } from 'react';
import type { Habit, ReminderSettings as ReminderSettingsType } from '../types';

interface ReminderSettingsProps {
  habits: Habit[];
  settings: ReminderSettingsType;
  onSave: (settings: ReminderSettingsType) => void;
}

export function ReminderSettings({ habits, settings, onSave }: ReminderSettingsProps): ReactNode {
  const [localSettings, setLocalSettings] = useState<ReminderSettingsType>(settings);

  const handleToggleEnabled = async () => {
    const newEnabled = !localSettings.enabled;
    if (newEnabled && typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
      await Notification.requestPermission();
    }
    setLocalSettings(prev => ({ ...prev, enabled: newEnabled }));
  };

  const handleTimeChange = (time: string) => {
    setLocalSettings(prev => ({ ...prev, time }));
  };

  const handleHabitToggle = (habitId: string) => {
    setLocalSettings(prev => ({
      ...prev,
      habitReminders: {
        ...prev.habitReminders,
        [habitId]: !prev.habitReminders[habitId],
      },
    }));
  };

  const handleSave = () => {
    onSave(localSettings);
  };

  return (
    <div data-testid="reminder-settings" className="space-y-5">
      <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reminders</h3>

      <div className="flex items-center justify-between">
        <label htmlFor="reminder-toggle" className="text-sm text-gray-700 dark:text-gray-300">
          Enable reminders
        </label>
        <button
          id="reminder-toggle"
          role="switch"
          aria-checked={localSettings.enabled}
          aria-label="Enable reminders"
          onClick={handleToggleEnabled}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1e1e1e] ${
            localSettings.enabled ? 'bg-brand-500' : 'bg-calm-300 dark:bg-[#444]'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
              localSettings.enabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      <div>
        <label htmlFor="reminder-time" className="text-sm text-gray-700 dark:text-gray-300 block mb-1.5">
          Reminder time
        </label>
        <input
          id="reminder-time"
          type="time"
          value={localSettings.time}
          onChange={(e) => handleTimeChange(e.target.value)}
          className="h-10 px-3 rounded-lg border-2 border-calm-200 dark:border-[#444] focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 outline-none transition-all duration-200 bg-white dark:bg-[#1e1e1e] text-gray-800 dark:text-gray-100"
        />
      </div>

      {habits.length > 0 && (
        <div className="space-y-3 pt-3 border-t border-calm-100 dark:border-[#333]">
          <h4 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Per-habit reminders</h4>
          {habits.map((habit) => (
            <div key={habit.id} className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                <span aria-hidden="true">{habit.emoji}</span> {habit.name}
              </span>
              <button
                role="switch"
                aria-checked={localSettings.habitReminders[habit.id] ?? false}
                aria-label={`${habit.name} reminder`}
                onClick={() => handleHabitToggle(habit.id)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1e1e1e] ${
                  localSettings.habitReminders[habit.id] ? 'bg-brand-500' : 'bg-calm-300 dark:bg-[#444]'
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                    localSettings.habitReminders[habit.id] ? 'translate-x-5' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        onClick={handleSave}
        className="w-full h-11 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 active:bg-brand-700 active:scale-[0.98] transition-all duration-200 shadow-sm shadow-brand-500/20 hover:shadow-md hover:shadow-brand-500/25 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
      >
        Save
      </button>
    </div>
  );
}
