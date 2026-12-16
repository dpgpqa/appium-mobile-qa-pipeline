# Contributing to Appium Mobile QA Pipeline

1. Fork or branch from `main` using a descriptive branch name (`feat/...`, `fix/...`, `docs/...`).
2. Follow the non-negotiable engineering rules in [`CLAUDE.md`](CLAUDE.md):
   - Keep all locators inside `src/screens/` (never in `tests/`).
   - Prefer `byAccessibilityId()` (`~id`) over text fallbacks; never use brittle XPath or `browser.pause()`.
   - Validate all fixture datasets with Zod schemas in `src/utils/testData.ts`.
3. Run local checks before opening a PR:
   ```bash
   npm run typecheck
   npm run lint
   npm run format:check
   npm run test:unit
   npm run test:api
   ```
4. Open a Pull Request targeting `main` and verify that all GitHub Actions checks (Lint/Unit/API, Android E2E, iOS E2E) pass.
