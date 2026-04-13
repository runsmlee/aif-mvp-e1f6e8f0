import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { HabitForm } from '../src/components/HabitForm';

const existingHabits = [
  { id: 'h1', name: 'Exercise', emoji: '🏋️', createdAt: '', order: 0, reminderEnabled: false },
];

describe('HabitForm', () => {
  it('renders without crash', () => {
    render(<HabitForm onAdd={() => {}} existingHabits={[]} />);
    expect(screen.getByPlaceholderText(/habit name/i)).toBeInTheDocument();
  });

  it('shows input field for habit name', () => {
    render(<HabitForm onAdd={() => {}} existingHabits={[]} />);
    expect(screen.getByPlaceholderText(/habit name/i)).toBeInTheDocument();
  });

  it('shows emoji picker button', () => {
    render(<HabitForm onAdd={() => {}} existingHabits={[]} />);
    expect(screen.getByRole('button', { name: /emoji/i })).toBeInTheDocument();
  });

  it('submitting with empty name shows validation message', () => {
    render(<HabitForm onAdd={() => {}} existingHabits={[]} />);
    const submitButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(submitButton);
    expect(screen.getByText(/habit name is required/i)).toBeInTheDocument();
  });

  it('submitting valid name calls onAdd callback with correct data', () => {
    const onAdd = vi.fn();
    render(<HabitForm onAdd={onAdd} existingHabits={[]} />);
    const input = screen.getByPlaceholderText(/habit name/i);
    fireEvent.change(input, { target: { value: 'Morning Run' } });
    const submitButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(submitButton);
    expect(onAdd).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Morning Run' })
    );
  });

  it('form resets after successful submission', () => {
    const onAdd = vi.fn();
    render(<HabitForm onAdd={onAdd} existingHabits={[]} />);
    const input = screen.getByPlaceholderText(/habit name/i);
    fireEvent.change(input, { target: { value: 'Morning Run' } });
    const submitButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(submitButton);
    expect(input).toHaveValue('');
  });

  it('duplicate habit name shows validation message', () => {
    render(<HabitForm onAdd={() => {}} existingHabits={existingHabits} />);
    const input = screen.getByPlaceholderText(/habit name/i);
    fireEvent.change(input, { target: { value: 'Exercise' } });
    const submitButton = screen.getByRole('button', { name: /add/i });
    fireEvent.click(submitButton);
    expect(screen.getByText(/this habit already exists/i)).toBeInTheDocument();
  });
});
