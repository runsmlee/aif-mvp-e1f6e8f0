import { useState, useMemo, useEffect, type ReactNode } from 'react';
import { useHabits } from './hooks/useHabits';
import { useCompletions } from './hooks/useCompletions';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useAnalytics } from './hooks/useAnalytics';
import { Dashboard } from './components/Dashboard';
import { HabitForm } from './components/HabitForm';
import { Heatmap } from './components/Heatmap';
import { WeeklySummary } from './components/WeeklySummary';
import { ReminderSettings } from './components/ReminderSettings';
import { EmptyState } from './components/EmptyState';
import type { ReminderSettings as ReminderSettingsType, ViewMode, DayCompletion } from './types';

export default function App(): ReactNode {
  const { habits, addHabit, removeHabit } = useHabits();
  const { completions, toggleCompletion, getDayCompletions } = useCompletions();
  const [reminderSettings, setReminderSettings] = useLocalStorage<ReminderSettingsType>('reminders', {
    enabled: false,
    time: '08:00',
    habitReminders: {},
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [view, setView] = useState<ViewMode>('dashboard');
  const [darkMode, setDarkMode] = useLocalStorage<boolean>('dark-mode', false);

  useAnalytics();

  // Sync dark mode class to document
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', darkMode ? '#1a1a1a' : '#fafaf9');
  }, [darkMode]);

  const heatmapData = useMemo((): DayCompletion[] => {
    const raw = getDayCompletions(84);
    return raw.map(d => ({ ...d, total: habits.length }));
  }, [getDayCompletions, habits.length]);

  const handleAddHabit = (data: { name: string; emoji: string }) => {
    addHabit(data.name, data.emoji);
    setShowAddForm(false);
  };

  const handleSaveReminders = (settings: ReminderSettingsType) => {
    setReminderSettings(settings);
  };

  return (
    <div className="min-h-screen bg-calm-50 dark:bg-[#111111] transition-colors duration-300">
      <div className="max-w-lg mx-auto px-5 py-8 pb-28 sm:px-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-sm shadow-brand-500/25">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8l4 4L14 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100 tracking-tight">
              Streakline
            </h1>
          </div>
          <nav className="flex items-center gap-1 bg-calm-100 dark:bg-[#1e1e1e] rounded-xl p-1" role="tablist" aria-label="Main navigation">
            <button
              role="tab"
              onClick={() => setView('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                view === 'dashboard'
                  ? 'bg-white dark:bg-[#2e2e2e] text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              aria-selected={view === 'dashboard'}
              aria-controls="panel-dashboard"
            >
              Today
            </button>
            <button
              role="tab"
              onClick={() => setView('heatmap')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                view === 'heatmap'
                  ? 'bg-white dark:bg-[#2e2e2e] text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              aria-selected={view === 'heatmap'}
              aria-controls="panel-heatmap"
            >
              Progress
            </button>
            <button
              role="tab"
              onClick={() => setView('settings')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                view === 'settings'
                  ? 'bg-white dark:bg-[#2e2e2e] text-gray-900 dark:text-gray-100 shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
              aria-selected={view === 'settings'}
              aria-controls="panel-settings"
            >
              Settings
            </button>
          </nav>
        </header>

        {/* Main Content */}
        <main>
          {view === 'dashboard' && (
            <div id="panel-dashboard" role="tabpanel">
              {habits.length === 0 && !showAddForm ? (
                <EmptyState onAddClick={() => setShowAddForm(true)} />
              ) : (
                <>
                  <Dashboard
                    habits={habits}
                    completions={completions}
                    onToggle={toggleCompletion}
                  />

                  {/* Add Habit Button/Form */}
                  <div className="mt-8">
                    {showAddForm ? (
                      <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5 shadow-sm animate-card-in">
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">New Habit</h3>
                          <button
                            onClick={() => setShowAddForm(false)}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-calm-100 dark:hover:bg-[#333] transition-colors"
                            aria-label="Cancel adding habit"
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </button>
                        </div>
                        <HabitForm onAdd={handleAddHabit} existingHabits={habits} />
                      </div>
                    ) : (
                      <button
                        onClick={() => setShowAddForm(true)}
                        className="w-full h-12 rounded-xl border-2 border-dashed border-calm-300 dark:border-[#333] text-calm-400 dark:text-gray-500 hover:border-brand-400 hover:text-brand-500 dark:hover:border-brand-500 dark:hover:text-brand-400 hover:bg-brand-50/50 dark:hover:bg-brand-500/10 transition-all duration-200 font-medium text-sm"
                      >
                        + Add Habit
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {view === 'heatmap' && (
            <div id="panel-heatmap" role="tabpanel" className="space-y-6">
              <Heatmap dayCompletions={heatmapData} totalHabits={habits.length} />
              {habits.length > 0 && (
                <WeeklySummary habits={habits} completions={completions} />
              )}
            </div>
          )}

          {view === 'settings' && (
            <div id="panel-settings" role="tabpanel" className="space-y-6">
              {/* Appearance */}
              <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5">
                <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Appearance</h3>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-gray-400" aria-hidden="true">
                      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M10 4v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                    <label htmlFor="dark-mode-toggle" className="text-sm text-gray-700 dark:text-gray-300">
                      Dark mode
                    </label>
                  </div>
                  <button
                    id="dark-mode-toggle"
                    role="switch"
                    aria-checked={darkMode}
                    aria-label="Toggle dark mode"
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1e1e1e] ${
                      darkMode ? 'bg-brand-500' : 'bg-calm-300 dark:bg-[#444]'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                        darkMode ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5">
                <ReminderSettings
                  habits={habits}
                  settings={reminderSettings}
                  onSave={handleSaveReminders}
                />
              </div>

              {habits.length > 0 && (
                <div className="bg-white dark:bg-[#1e1e1e] rounded-2xl border border-calm-200 dark:border-[#333] p-5">
                  <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4">Manage Habits</h3>
                  <div className="space-y-1">
                    {habits.map((habit) => (
                      <div key={habit.id} className="flex items-center justify-between py-3 px-2 -mx-2 rounded-lg hover:bg-calm-50 dark:hover:bg-[#282828] transition-colors group">
                        <div className="flex items-center gap-3">
                          <span className="text-lg" aria-hidden="true">{habit.emoji}</span>
                          <span className="text-sm text-gray-700 dark:text-gray-300">{habit.name}</span>
                        </div>
                        <button
                          onClick={() => removeHabit(habit.id)}
                          className="text-xs text-gray-400 hover:text-red-500 dark:text-gray-500 dark:hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-500/10 opacity-0 group-hover:opacity-100"
                          aria-label={`Delete ${habit.name}`}
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
