# AGENTS.md

## Project purpose

A small browser-based To-Do application built with React and TypeScript. Users can add tasks, mark them complete, and remove them. Tasks persist in browser `localStorage` through a custom hook.

## Architecture and important files

- `index.html` — HTML document and `#root` mount element.
- `src/main.tsx` — React entry point; renders `App` inside `StrictMode`.
- `src/App.tsx` — Main UI, input state, and add/complete/delete behavior.
- `src/App.css`, `src/index.css` — Application and global styles.
- `src/types/todo.ts` — `TodoType` definition (`id`, `title`, `completed`).
- `src/hooks/useLocalStorage.ts` — Generic localStorage-backed state hook.
- `src/App.test.tsx` — Tests for the main To-Do UI and interactions.
- `src/hooks/useLocalStorage.test.ts` — Tests for the persistence hook.
- `src/test/setup.ts` — Vitest setup for `@testing-library/jest-dom`.
- `vite.config.ts` — Vite React plugin and Vitest configuration.
- `tsconfig*.json` — TypeScript configuration.
- `eslint.config.js` — ESLint configuration.
- `package.json` — Dependencies and npm scripts.

Keep changes within the existing structure unless a requirement justifies a new file.

## Technology stack and dependencies

- React 19 and React DOM 19 — UI and browser rendering.
- TypeScript 5.9 — static typing.
- Vite 7 and `@vitejs/plugin-react` — development server and production build.
- Vitest 4, jsdom, and Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`) — automated tests and DOM interaction assertions.
- ESLint 9, `typescript-eslint`, `eslint-plugin-react-hooks`, and `eslint-plugin-react-refresh` — linting and React/TypeScript rules.

Use the versions and dependency declarations already present in `package.json`.

## Setup

From the repository root:

```bash
npm install
npm run dev
```

Vite's default development URL is `http://localhost:5173`.

## Verification commands

Run the available checks from the repository root:

```bash
npm run test -- --run
npm run lint
npm run build
```

There is currently no `typecheck` script in `package.json`. Do not claim that a standalone type-check command is available. If a separate TypeScript check is needed, request approval before adding or changing scripts; do not silently alter project configuration.

## Coding conventions

- Follow the existing React and TypeScript patterns and strict TypeScript configuration.
- Use clear, consistent names for components, functions, variables, and types.
- Keep components and hooks focused on a single responsibility.
- Reuse existing hooks and utilities, especially `useLocalStorage`, rather than duplicating their behavior.
- Preserve existing application behavior unless the task explicitly requests a change.
- Keep formatting and import conventions consistent with nearby files.

## Testing expectations

- Add or update tests when behavior changes.
- Place application tests alongside the existing `src/App.test.tsx` pattern and hook tests alongside the hook.
- Run relevant tests after modifications; run the full test suite when practical.
- Never claim tests, lint, or builds pass unless the corresponding command was actually executed. Report failures and skipped checks accurately.

## Security and forbidden actions

- Never expose API keys, passwords, tokens, or other secrets.
- Never modify `.env` files that contain secrets.
- Never execute destructive commands or commands that may irreversibly remove or overwrite data.
- Never deploy to production.
- Never install, remove, or upgrade dependencies without explicit human approval.
- Never overwrite or delete user data, including existing local files or stored application data.
- Do not commit changes without explicit human approval.

## Review requirements

Before handing off changes:

1. Explain every modified or added file and why it changed.
2. Show the complete diff.
3. Report the exact test, lint, and build commands executed and their results; identify checks not run.
4. Obtain human approval before committing or deploying. Deployment is prohibited unless separately authorized and the prohibition above is explicitly changed by the user.
