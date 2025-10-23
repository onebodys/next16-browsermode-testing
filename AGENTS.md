# Repository Guidelines

## Project Structure & Module Organization
- `app/` holds the Next.js App Router pages; `app/layout.tsx` defines shared HTML scaffolding and `app/page.tsx` is the primary entry point. Pair new views with colocated CSS modules (see `app/page.module.css`) when you need component-scoped styles.
- `globals.css` centralizes global design tokens; extend it sparingly and prefer component styles for specificity.
- `public/` serves static assets (favicons, Open Graph images). Place immutable files here to keep import paths clean.
- Configuration lives at the project root: `next.config.ts`, `tsconfig.json`, and `biome.json`. Update these in tandem when adjusting build or lint behavior.

## Build, Test, and Development Commands
- `npm run dev` (or `bun dev`) launches the local dev server at http://localhost:3000 with hot reloading.
- `npm run build` performs a production build; run it before shipping to ensure APIs, routes, and static assets compile cleanly.
- `npm run start` serves the output of `npm run build` and is useful for smoke-testing production bundles.
- `npm run lint` invokes Biome for linting and formatting; it fails on stylistic or TypeScript issues, so run it before every push.

## Coding Style & Naming Conventions
- Let Biome format all TypeScript, JavaScript, and CSS—avoid manual tweaks after running `npm run lint`.
- Use functional React components with PascalCase filenames inside `app/`, export default routes from `page.tsx`, and colocate helper modules using camelCase.
- Favor TypeScript types over interfaces for simple shapes, and keep props typed explicitly.
- Name CSS module classes with dashed lowercase (e.g., `.hero-title`) to match existing patterns.

## Testing Guidelines
- The repository does not yet ship automated tests; when contributing features or bug fixes, include unit coverage with `@testing-library/react` (place files under `app/**/__tests__/`) or integration coverage using Playwright in `tests/`.
- Align test names with the user behavior under test (e.g., `renders error state`). Keep tests deterministic and avoid network calls; mock external APIs at the component boundary.
- Document any new scripts (e.g., `npm run test`) in `package.json` when you add testing tooling.

## Agent-Specific Instructions
- Think through tasks in English but communicate all outputs in Japanese to match stakeholder expectations.
- Write every in-code comment and log message in Japanese, keeping phrasing consistent with the surrounding UI text.
- After modifying any code, run the relevant test suites and confirm they pass before opening a pull request.
- Follow t-wada’s TDD workflow when implementing changes: write a failing test first, make the minimal fix, and refactor while keeping tests green.
- After editing code, execute `npm run lint` and iterate until it passes to maintain consistent formatting and static analysis hygiene.

## Commit & Pull Request Guidelines
- Follow the existing history’s concise present-tense style (`Initial commit from Create Next App`). Prefix the summary with an optional scope when helpful (e.g., `app: add hero section`).
- Reference related issues in the PR body, list manual verification steps (`npm run build`, `npm run lint`), and attach screenshots or screen recordings for UI changes.
- Ensure PRs remain focused: isolate unrelated refactors, note any follow-up tasks, and confirm lint/build checks pass locally before requesting review.
