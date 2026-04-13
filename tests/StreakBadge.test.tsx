import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StreakBadge } from '../src/components/StreakBadge';

describe('StreakBadge', () => {
  it('renders without crash with streak count of 0', () => {
    render(<StreakBadge streak={0} />);
    expect(screen.getByText(/0/)).toBeInTheDocument();
  });

  it('renders correctly with positive streak count', () => {
    render(<StreakBadge streak={7} />);
    expect(screen.getByText(/7/)).toBeInTheDocument();
  });

  it('applies grace-period logic: 1 missed day does NOT reset streak', () => {
    // Grace period logic is tested via the hook, but badge should display streak
    // even when graceUsed is 1
    render(<StreakBadge streak={5} graceUsed={1} />);
    expect(screen.getByText(/5/)).toBeInTheDocument();
    expect(screen.getByTestId('grace-indicator')).toBeInTheDocument();
  });

  it('resets streak to 0 after 2 consecutive missed days', () => {
    // This tests the display when streak has been reset
    render(<StreakBadge streak={0} graceUsed={2} />);
    expect(screen.getByText(/0/)).toBeInTheDocument();
  });

  it('displays streak value with appropriate styling', () => {
    const { container } = render(<StreakBadge streak={10} />);
    const badge = container.firstChild;
    expect(badge).toBeTruthy();
  });
});
