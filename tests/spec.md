# Test Specifications

## Unit Tests (Vitest + React Testing Library)

### HabitCard.test.tsx
- [ ] renders without crash
- [ ] displays habit name and emoji icon
- [ ] shows incomplete state by default (unchecked circle)
- [ ] tapping toggle marks habit as complete (checked circle + color transition)
- [ ] tapping toggle again marks habit as incomplete
- [ ] displays current streak count
- [ ] streak count shows "🔥" emoji for streaks ≥ 3 days
- [ ] completion state persists after unmount/remount

### HabitForm.test.tsx
- [ ] renders without crash
- [ ] shows input field for habit name
- [ ] shows emoji picker button
- [ ] submitting with empty name shows validation message "Habit name is required"
- [ ] submitting valid name calls onAdd callback with correct data
- [ ] form resets after successful submission
- [ ] duplicate habit name shows validation message "This habit already exists"

### Heatmap.test.tsx
- [ ] renders without crash
- [ ] displays 84 cells (12 weeks × 7 days)
- [ ] empty cells show default background for days with no completions
- [ ] completed days show purple fill with opacity proportional to completion count
- [ ] hovering a cell shows tooltip with date and completion status
- [ ] correctly renders data from stored completion history

### Dashboard.test.tsx
- [ ] renders without crash
- [ ] shows today's date and greeting
- [ ] displays total habit count
- [ ] displays today's completion count as fraction (e.g., "3/5")
- [ ] displays overall completion percentage
- [ ] displays best active streak across all habits
- [ ] shows motivational micro-copy that changes based on completion state
- [ ] shows "All done!" message when all habits are checked for today

### StreakBadge.test.tsx
- [ ] renders without crash with streak count of 0
- [ ] renders correctly with positive streak count
- [ ] applies grace-period logic: 1 missed day does NOT reset streak
- [ ] resets streak to 0 after 2 consecutive missed days
- [ ] displays streak value with appropriate styling

### WeeklySummary.test.tsx
- [ ] renders without crash
- [ ] displays current week completion rate as percentage
- [ ] displays comparison vs. previous week (up/down/neutral)
- [ ] shows best streak maintained this week
- [ ] shows one-line insight text

### ReminderSettings.test.tsx
- [ ] renders without crash
- [ ] shows time picker defaulting to 08:00
- [ ] toggling reminder on requests notification permission
- [ ] saving settings persists to localStorage
- [ ] shows per-habit toggle for reminder enable/disable

## User Journey Tests

### Primary Workflow: Daily Check-In
1. App loads → Dashboard shows today's habits, all marked incomplete
2. User taps first habit toggle → Habit marks complete, streak increments if applicable
3. User taps remaining habits → All show complete state
4. Dashboard updates to show "All done!" and 100% completion
5. User reloads page → All completion states persist correctly

### Onboarding Workflow: First Habit
1. App loads with no habits → Shows empty state with "Add your first habit" CTA
2. User taps "Add habit" → HabitForm appears
3. User types "Morning meditation" and selects emoji → Form validates
4. User submits → Habit appears in dashboard, form closes
5. User reloads → Habit persists

### Streak Building Workflow
1. User has a 5-day streak on "Exercise"
2. User misses day 6 (does not check in)
3. Day 7 loads → Streak still shows 5 (grace period active)
4. User checks in on day 7 → Streak increments to 6
5. User misses days 7 AND 8 → Day 9 loads, streak resets to 0

### Progress Review Workflow
1. User has 3 weeks of check-in data
2. User scrolls to heatmap section → 12-week heatmap renders with purple cells
3. User hovers over a cell → Tooltip shows date and completion status
4. User opens weekly summary → Shows completion rate and week-over-week comparison

## Acceptance Criteria Checklist
(Reviewer verifies these against PRD.md Must Have features)
- [ ] AC: User can create a habit in < 3 taps, and it persists across sessions
- [ ] AC: User can mark all habits complete in < 5 seconds total; state persists after page reloads
- [ ] AC: Streak increments correctly after daily check-in and persists across page reloads
- [ ] AC: Heatmap renders correctly with real completion data; hovering a cell shows the date and completion count
- [ ] AC: Dashboard loads in < 1s; all metrics reflect real data from localStorage
