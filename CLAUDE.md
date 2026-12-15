# CLAUDE.md — Appium Mobile QA Pipeline Rules

This repository is an enterprise-ready **Android (UiAutomator2) + iOS (XCUITest)** mobile automation framework built with **Appium 2 + WebdriverIO + TypeScript**.

## Non-Negotiable Engineering Rules

1. **Locator Priority (strict order):**
   - `~accessibilityId` (`byAccessibilityId(...)`) — FIRST CHOICE (works on both Android `content-desc` and iOS `accessibilityIdentifier`)
   - Native platform selectors via `byText(...)` (UiAutomator2 `UiSelector` / `-ios predicate string`)
   - **NEVER** use brittle absolute XPath (`//android.widget.LinearLayout[1]/...`) or coordinate taps unless testing gestures.
2. **Zero fixed sleeps:**
   - **NEVER** use `browser.pause()` or `setTimeout()`. Always use `waitForDisplayed`, `waitForEnabled`, or `waitForExist` inside `BaseScreen`.
3. **Screen Object Model (SOM):**
   - All selectors live inside `src/screens/*.ts`. Tests in `tests/` must NEVER call `$(...)` directly.
   - Every screen extends `BaseScreen` and defines `protected readonly screenId`.
4. **Typed Test Data:**
   - All JSON fixtures in `test-data/` must be parsed through Zod schemas in `src/utils/testData.ts`.
5. **Cross-Platform Parity:**
   - Every smoke and regression spec must pass on **both Android and iOS** without platform-specific forks in test files.

## AI Workflows Available

- `agents/mobile-test-writer.md` — Author cross-platform Mocha/WDIO mobile specs
- `agents/screen-object-builder.md` — Scaffold new Screen Objects with accessibility IDs
- `agents/mobile-triage.md` — Root-cause mobile CI failures (Appium logs, WDA, UiAutomator2)
- `skills/` — Reusable procedures for screen authoring, self-healing locators, and failure triage
- `commands/` — Slash-style task runbooks (`smoke-android`, `smoke-ios`, `new-screen`, `triage`)

## Definition of Done (PRs)

- `npm run typecheck` passes with 0 errors
- `npm run lint` passes with 0 errors
- `npm run test:unit` and `npm run test:api` pass
- Android & iOS CI jobs pass on GitHub Actions
