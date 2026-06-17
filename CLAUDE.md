# CLAUDE.md — Restaurant Management

Project-level rules and conventions for Claude to follow in this repository.

---

## Git Workflow

- **Always add yourself as co-author on every commit:**
  ```
  Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
  ```
- **After completing any code change, ask the user:** "Do you want to commit these changes, or would you like to test first?" Never commit without explicit confirmation.
- **Branch rule:** All new work goes on a feature branch. Never push directly to `main`. Merge only after user confirms.
- **Commit messages:** Imperative mood, present tense. Describe the *why*, not just the *what*. Keep the subject line under 72 characters.

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- **Routing:** React Router v6
- **Icons:** lucide-react
- **State:** React Context (in-memory for now; no external state manager)
- **Language:** JavaScript (JSX) — not TypeScript yet

---

## Project Structure

```
src/
  context/        — React Context providers and hooks
  components/     — Reusable UI components only (no page-level logic)
  pages/          — One file per route; route-level components live here
  assets/         — Static images, fonts
```

- **Do not** put page-level logic inside `components/`. Pages own their data-fetching and layout; components are dumb/presentational.
- As the app grows, introduce a `features/` folder for self-contained feature slices (components + logic + types together).

---

## Naming Conventions

| Thing | Convention | Example |
|---|---|---|
| Component files | PascalCase | `RestaurantCard.jsx` |
| Page files | PascalCase | `AdminDashboard.jsx` |
| Hook files | camelCase, `use` prefix | `useRestaurants.js` |
| Utility files | camelCase | `formatPrice.js` |
| Context files | PascalCase | `AppContext.jsx` |
| CSS class names | Tailwind utilities only — no custom class names unless unavoidable |
| Constants | UPPER_SNAKE_CASE | `MAX_DISHES_PER_PAGE` |

---

## Component Rules

- One component per file.
- Props go at the top of the function body (destructure immediately).
- Keep components small — if a component exceeds ~120 lines, split it.
- No default exports for utility functions; always named exports. Default exports only for components and pages.
- Never lift state higher than necessary.

---

## Styling Rules (Tailwind)

- Use Tailwind utility classes directly in JSX — no separate CSS files for component styles.
- Never use inline `style={{}}` unless strictly unavoidable (e.g., dynamic values Tailwind can't express).
- Keep class strings readable: group related utilities (`flex items-center gap-2` together, then sizing, then color).
- For conditional classes, compose strings clearly — avoid deeply nested ternaries in `className`.
- Design tokens (colors, spacing) come from Tailwind's config, not hardcoded hex values.
- Accent color for this project: **orange** (`orange-500` primary, `orange-600` hover).

---

## State Management

- All shared state lives in `src/context/AppContext.jsx`.
- Components consume state via the `useApp()` hook — never import context directly.
- If a piece of state is only needed within one component tree, keep it local with `useState`.
- No external state libraries (Redux, Zustand, etc.) unless complexity clearly demands it — discuss first.

---

## Code Quality

- No unused imports or variables — clean up before every commit.
- No `console.log` left in committed code.
- No commented-out code blocks — delete dead code; git history preserves it.
- No `any` types if/when TypeScript is introduced.
- Validate all user inputs at the form level before touching state.
- Never expose the admin credential in UI text in production — the hint on the login page is for demo purposes only.

---

## UX & Design Principles

- **Clean and minimal** — no decorative elements that don't serve a function.
- **Production feel** — proper loading states, empty states, error messages, and confirmation dialogs for destructive actions.
- All destructive actions (delete restaurant, delete dish) must have a confirmation modal before executing.
- Forms must show inline validation errors, not alert boxes.
- The public view and admin view are strictly separated — a non-admin must never see admin controls.

---

## What to Ask Before Starting a Task

If a request is ambiguous, ask one focused clarifying question rather than listing multiple options. Keep it tight — the user should be able to answer in one sentence.

---

## Out of Scope (for now)

- Persistent storage / database
- Multi-user auth / signup flows
- Image uploads (image URL input only)
- Payment or ordering flows
