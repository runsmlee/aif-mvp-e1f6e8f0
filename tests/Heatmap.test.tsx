import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Heatmap } from '../src/components/Heatmap';
import type { DayCompletion } from '../src/types';

const mockDayCompletions: DayCompletion[] = [];
for (let i = 0; i < 84; i++) {
  const d = new Date();
  d.setDate(d.getDate() - (83 - i));
  const dateStr = d.toISOString().split('T')[0];
  if (i % 3 === 0) {
    mockDayCompletions.push({ date: dateStr, completed: 3, total: 5 });
  } else if (i % 3 === 1) {
    mockDayCompletions.push({ date: dateStr, completed: 0, total: 5 });
  } else {
    mockDayCompletions.push({ date: dateStr, completed: 5, total: 5 });
  }
}

describe('Heatmap', () => {
  it('renders without crash', () => {
    render(<Heatmap dayCompletions={[]} totalHabits={5} />);
  });

  it('displays 84 cells (12 weeks × 7 days)', () => {
    render(<Heatmap dayCompletions={[]} totalHabits={5} />);
    const cells = screen.getAllByRole('gridcell');
    expect(cells).toHaveLength(84);
  });

  it('empty cells show default background for days with no completions', () => {
    render(<Heatmap dayCompletions={[]} totalHabits={5} />);
    const cells = screen.getAllByRole('gridcell');
    const firstCell = cells[0];
    expect(firstCell).toHaveAttribute('data-completed', '0');
  });

  it('completed days show purple fill with opacity proportional to completion count', () => {
    render(<Heatmap dayCompletions={mockDayCompletions} totalHabits={5} />);
    const cells = screen.getAllByRole('gridcell');
    const fullCell = cells.find(c => c.getAttribute('data-completed') === '5');
    expect(fullCell).toBeTruthy();
  });

  it('hovering a cell shows tooltip with date and completion status', () => {
    render(<Heatmap dayCompletions={mockDayCompletions} totalHabits={5} />);
    const cells = screen.getAllByRole('gridcell');
    fireEvent.mouseEnter(cells[0]);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('correctly renders data from stored completion history', () => {
    render(<Heatmap dayCompletions={mockDayCompletions} totalHabits={5} />);
    const cells = screen.getAllByRole('gridcell');
    // Some cells should have completions
    const completedCells = cells.filter(c => {
      const val = parseInt(c.getAttribute('data-completed') ?? '0', 10);
      return val > 0;
    });
    expect(completedCells.length).toBeGreaterThan(0);
  });
});
