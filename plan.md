# QuizArena — Fullstack Upgrade Plan

## User Stories
- As a visitor, I can sign up and log in so my quiz results are saved to my account.
- As a logged-in user, I can play a quiz and my score/time is saved to the database.
- As a logged-in user, I can see a leaderboard of top scores across all users.
- As an admin, I can add/edit/delete quiz questions without touching code.
- As any user, I see clear loading, empty, and error states — never a blank screen.

## Data Shapes

### User
```
{ _id, name, email (unique), passwordHash, role: "user" | "admin", createdAt }
```

### Question
```
{ _id, category, questionText, options: [String] (4), correctAnswerIndex, difficulty, createdAt }
```

### Result
```
{ _id, userId (ref User), score, totalQuestions, timeTakenSeconds, category, createdAt }
```

## Acceptance Criteria
- Passwords hashed with bcrypt (cost 12), never stored/returned in plaintext.
- JWT stored in httpOnly, Secure, SameSite=Lax cookie — not localStorage (XSS risk).
- All quiz-mutating routes (add/edit/delete question) require role=admin, enforced server-side.
- Every route validates input before hitting the database.
- Leaderboard query is server-side sorted (score desc, timeTaken asc), paginated.

## Edge Cases
- Duplicate email on signup → 409 with clear message.
- Wrong password → generic "invalid credentials" (don't reveal which field was wrong).
- Expired/missing JWT on protected route → 401, frontend redirects to login.
- Non-admin hitting admin route → 403.
- Empty leaderboard (no results yet) → friendly empty state, not error.

## Open Questions (answer before building frontend)
- Does QuizArena need multiple categories/difficulty levels, or one fixed quiz?
- Should guests be allowed to play without login (score just not saved)?
