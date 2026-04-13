import { useState, useRef, useEffect, type ReactNode, type FormEvent } from 'react';
import type { Habit } from '../types';

const DEFAULT_EMOJIS = ['🏋️', '📖', '🧘', '💧', '🚶', '✍️', '🎵', '💤', '🥗', '💊'];

interface HabitFormProps {
  onAdd: (habit: { name: string; emoji: string }) => void;
  existingHabits: Habit[];
}

export function HabitForm({ onAdd, existingHabits }: HabitFormProps): ReactNode {
  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('🏋️');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [error, setError] = useState('');
  const pickerRef = useRef<HTMLDivElement>(null);

  // Close emoji picker on outside click
  useEffect(() => {
    if (!showEmojiPicker) return;
    const handleClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowEmojiPicker(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [showEmojiPicker]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError('Habit name is required');
      return;
    }

    if (existingHabits.some(h => h.name.toLowerCase() === trimmedName.toLowerCase())) {
      setError('This habit already exists');
      return;
    }

    onAdd({ name: trimmedName, emoji });
    setName('');
    setEmoji('🏋️');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3" data-testid="habit-form">
      <div className="flex gap-2.5">
        <div className="relative" ref={pickerRef}>
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center text-xl transition-all duration-200 ${
              showEmojiPicker
                ? 'border-brand-400 bg-brand-50 dark:bg-brand-500/10 ring-2 ring-brand-200 dark:ring-brand-500/30'
                : 'border-calm-200 dark:border-[#444] hover:border-calm-300 dark:hover:border-[#555] hover:bg-calm-50 dark:hover:bg-[#282828]'
            }`}
            aria-label="Emoji picker"
            aria-expanded={showEmojiPicker}
          >
            {emoji}
          </button>
          {showEmojiPicker && (
            <div className="absolute top-14 left-0 bg-white dark:bg-[#2e2e2e] rounded-xl border border-calm-200 dark:border-[#444] shadow-xl p-2.5 grid grid-cols-5 gap-1 z-10 animate-card-in">
              {DEFAULT_EMOJIS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => { setEmoji(e); setShowEmojiPicker(false); }}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center text-lg transition-all duration-150 hover:bg-brand-50 dark:hover:bg-brand-500/15 ${
                    emoji === e ? 'bg-brand-100 dark:bg-brand-500/25 ring-1 ring-brand-300 dark:ring-brand-400/30' : ''
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          )}
        </div>
        <input
          type="text"
          value={name}
          onChange={(e) => { setName(e.target.value); setError(''); }}
          placeholder="Habit name"
          className="flex-1 h-12 px-4 rounded-xl border-2 border-calm-200 dark:border-[#444] focus:border-brand-400 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-500/20 outline-none transition-all duration-200 text-gray-800 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-600 bg-white dark:bg-[#1e1e1e]"
          aria-label="Habit name"
          autoFocus
        />
        <button
          type="submit"
          className="h-12 px-6 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 active:bg-brand-700 active:scale-[0.98] transition-all duration-200 shadow-sm shadow-brand-500/20 hover:shadow-md hover:shadow-brand-500/25 min-w-[56px] focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
        >
          Add
        </button>
      </div>
      {error && (
        <p className="text-sm text-red-500 dark:text-red-400 pl-1" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
