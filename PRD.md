# Streakline — Product Requirements Document

## Problem
People struggle to build consistent daily routines because existing habit trackers are overloaded with features, gamification, and social pressure. Users need a calm, focused tool that makes tracking habits frictionless and makes progress visible — without the noise. The pain is especially acute for professionals who want to build 3–7 keystone habits (exercise, reading, meditation, hydration) but abandon trackers within two weeks due to complexity and guilt-heavy UI.

## Target Users
Professionals aged 25–40 who want to establish 3–7 daily keystone habits. They value simplicity, clear visual feedback, and low-friction interactions. They've tried habit trackers before but abandoned them due to notification fatigue, feature bloat, or shame-based streak mechanics.

## Core Features

### Must Have
- **Habit Management**: Add, edit, reorder, and delete habits with a name and optional emoji icon. Each habit stores a creation date for historical tracking. — Acceptance Criteria: User can create a habit in < 3 taps, and it persists across sessions.
- **Daily Check-In**: A single-tap toggle per habit to mark completion for today. Shows a clear visual state (incomplete → complete) with immediate haptic-style feedback (color transition + subtle animation). — Acceptance Criteria: User can mark all habits complete in < 5 seconds total; state persists after page reload.
- **Streak Counter**: Each habit displays its current consecutive-day streak. Uses a forgiving "grace period" model — a streak breaks only after 2 consecutive missed days, reducing guilt. — Acceptance Criteria: Streak increments correctly after daily check-in and persists across page reloads.
- **Progress Heatmap**: A GitHub-style contribution heatmap showing the last 12 weeks of completion history per habit. Each cell is color-coded (0 completions = empty, full week = saturated purple). — Acceptance Criteria: Heatmap renders correctly with real completion data; hovering a cell shows the date and completion count.
- **Dashboard Overview**: A single-screen view showing today's habits, overall completion percentage, current best streak across all habits, and a motivational micro-copy that adapts to progress state. — Acceptance Criteria: Dashboard loads in < 1s; all metrics reflect real data from localStorage.

### Should Have
- **Gentle Reminders**: Browser notification at a user-configured time (default 8:00 AM) if any habits remain incomplete. Uses Notification API with graceful permission flow. — Acceptance Criteria: Notification fires at configured time only when incomplete habits exist; user can enable/disable per-habit.
- **Weekly Summary**: A collapsible card showing this week's completion rate vs. last week, best streak maintained, and a one-line insight ("You're 20% more consistent than last week"). — Acceptance Criteria: Summary auto-generates every Monday from real stored data.

### Out of Scope (v1)
- Social features, leaderboards, or sharing (adds pressure, violates minimalism)
- Custom habit schedules (e.g., 3x/week, weekdays only) — adds complexity
- Cloud sync or multi-device support (v1 is single-device, localStorage)
- Paid tiers, subscriptions, or in-app purchases
- AI-powered insights or predictions (no backend for v1)

## Success Metrics
- Primary: User checks in all habits for 7 consecutive days (completes the "first week" loop)
- Secondary: User has at least 1 habit with a streak ≥ 14 days within 30 days of first use

## Design Principles
- **Calm by default**: No red numbers, no guilt-tripping missed days, no aggressive notifications. Empty states feel inviting, not accusatory.
- **One-tap everything**: Every core action (check in, add habit, view progress) requires exactly one tap or click. Zero unnecessary screens.
- **Progress over perfection**: Visualizations celebrate consistency, not perfection. The grace-period streak model embodies this.
