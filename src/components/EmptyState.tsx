import type { ReactNode } from 'react';

interface EmptyStateProps {
  onAddClick: () => void;
}

export function EmptyState({ onAddClick }: EmptyStateProps): ReactNode {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-card-in" data-testid="empty-state">
      <div className="w-20 h-20 mb-6 rounded-2xl bg-brand-50 dark:bg-brand-500/10 flex items-center justify-center border border-brand-100 dark:border-brand-500/20">
        <span className="text-4xl" aria-hidden="true">🌱</span>
      </div>
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-50 mb-2 tracking-tight">
        Start your streak
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 max-w-[260px] leading-relaxed">
        Add your first keystone habit and begin building consistency, one day at a time.
      </p>
      <button
        onClick={onAddClick}
        className="px-6 py-3 bg-brand-500 text-white rounded-xl font-semibold hover:bg-brand-600 active:bg-brand-700 active:scale-[0.98] transition-all duration-200 shadow-sm shadow-brand-500/25 hover:shadow-md hover:shadow-brand-500/30 text-base focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 animate-subtle-pulse"
      >
        Add your first habit
      </button>
    </div>
  );
}
