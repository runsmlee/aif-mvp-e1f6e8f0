import { useState, type ReactNode } from 'react';
import type { DayCompletion } from '../types';
import { getWeekDates, formatDisplayDate } from '../utils/dates';

interface HeatmapProps {
  dayCompletions: DayCompletion[];
  totalHabits: number;
}

export function Heatmap({ dayCompletions, totalHabits }: HeatmapProps): ReactNode {
  const [tooltip, setTooltip] = useState<{ date: string; completed: number; total: number } | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const weekDates = getWeekDates(12);
  const completionMap = new Map(dayCompletions.map(d => [d.date, d]));

  const weeks: string[][] = [];
  for (let w = 0; w < 12; w++) {
    const week: string[] = [];
    for (let d = 0; d < 7; d++) {
      week.push(weekDates[w * 7 + d]);
    }
    weeks.push(week);
  }

  const getCellColor = (date: string): string => {
    const completion = completionMap.get(date);
    const completed = completion?.completed ?? 0;
    if (completed === 0) return 'bg-calm-100 dark:bg-[#2e2e2e]';
    const ratio = totalHabits > 0 ? completed / totalHabits : 0;
    if (ratio <= 0.25) return 'bg-brand-200 dark:bg-brand-500/30';
    if (ratio <= 0.5) return 'bg-brand-300 dark:bg-brand-500/50';
    if (ratio <= 0.75) return 'bg-brand-400 dark:bg-brand-500/70';
    return 'bg-brand-500 dark:bg-brand-400';
  };

  const handleMouseEnter = (date: string, event: React.MouseEvent) => {
    const completion = completionMap.get(date);
    setTooltip({
      date,
      completed: completion?.completed ?? 0,
      total: completion?.total ?? totalHabits,
    });
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    setTooltipPos({ x: rect.left, y: rect.top - 8 });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="relative" data-testid="heatmap">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">12-Week Progress</h3>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] text-gray-400 dark:text-gray-500">Less</span>
          <div className="flex gap-0.5">
            <div className="w-2.5 h-2.5 rounded-sm bg-calm-100 dark:bg-[#2e2e2e]" />
            <div className="w-2.5 h-2.5 rounded-sm bg-brand-200 dark:bg-brand-500/30" />
            <div className="w-2.5 h-2.5 rounded-sm bg-brand-300 dark:bg-brand-500/50" />
            <div className="w-2.5 h-2.5 rounded-sm bg-brand-400 dark:bg-brand-500/70" />
            <div className="w-2.5 h-2.5 rounded-sm bg-brand-500 dark:bg-brand-400" />
          </div>
          <span className="text-[10px] text-gray-400 dark:text-gray-500">More</span>
        </div>
      </div>
      <div className="flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1" role="grid" aria-label="Progress heatmap">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1.5 flex-shrink-0" role="row">
            {week.map((date) => {
              const completion = completionMap.get(date);
              const completed = completion?.completed ?? 0;
              return (
                <div
                  key={date}
                  role="gridcell"
                  data-completed={completed}
                  className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[3px] ${getCellColor(date)} cursor-pointer transition-all duration-150 hover:ring-2 hover:ring-brand-300 dark:hover:ring-brand-400/50 hover:scale-125`}
                  onMouseEnter={(e) => handleMouseEnter(date, e)}
                  onMouseLeave={handleMouseLeave}
                  aria-label={`${formatDisplayDate(date)}: ${completed} of ${totalHabits} completed`}
                />
              );
            })}
          </div>
        ))}
      </div>
      {tooltip && (
        <div
          role="tooltip"
          className="absolute z-20 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg px-3 py-2 pointer-events-none whitespace-nowrap shadow-xl animate-tooltip"
          style={{ left: tooltipPos.x, top: tooltipPos.y, transform: 'translate(-50%, -100%)' }}
        >
          <div className="font-semibold">{formatDisplayDate(tooltip.date)}</div>
          <div className="text-gray-300 dark:text-gray-400 mt-0.5">
            {tooltip.completed}/{tooltip.total} completed
          </div>
        </div>
      )}
    </div>
  );
}
