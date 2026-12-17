# Appium Mobile QA Pipeline (Android & iOS)

[![CI](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/ci.yml/badge.svg)](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/ci.yml)
[![Security](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/security.yml/badge.svg)](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/security.yml)
[![Appium](https://img.shields.io/badge/Appium-UiAutomator2%20%7C%20XCUITest-662D91?logo=appium)](https://appium.io/)
[![Android & iOS](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-10B981)](https://webdriver.io/)
[![Live Dashboard](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-3B82F6?logo=github)](https://dpgpqa.github.io/appium-mobile-qa-pipeline/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Enterprise-grade **Mobile QA Automation Pipeline** for **Android (UiAutomator2)** and **iOS (XCUITest)** built with **Appium + WebdriverIO 9 + TypeScript**. Clone, point at your `.apk` / `.app`, and ship with confidence — E2E · API Contracts · Unit · Video Evidence · Security · AI-Assisted QA from a single toolchain.

The template ships **pre-wired against the open-source [WebdriverIO Native Demo App v2.2.0](https://github.com/webdriverio/native-demo-app)** (`com.wdiodemoapp` / `org.wdiodemoapp`) so CI runs real Android Emulator & iOS Simulator suites out of the box.

> New here? Read [`CLAUDE.md`](CLAUDE.md) for the non-negotiable engineering guardrails that AI agents and reviewers enforce on every PR, and [`CONTRIBUTING.md`](CONTRIBUTING.md) for the PR workflow.

---

## Contents

1. [Philosophy](#philosophy)
2. [What You Get](#what-you-get)
3. [Test Plan](#test-plan)
4. [Quick Start](#quick-start)
5. [Project Layout](#project-layout)
6. [The Screen Object Model](#the-screen-object-model)
7. [Test Data & Validation (Zod)](#test-data--validation-zod)
8. [Tagging Strategy](#tagging-strategy)
9. [CLI Reference](#cli-reference)
10. [Best Practices & Guardrails](#best-practices--guardrails)
11. [Branch Protection & Merge Workflow](#branch-protection--merge-workflow)
12. [Security](#security)
13. [CI / CD & Live Video Reports](#ci--cd--live-video-reports)
14. [Environment Variables](#environment-variables)
15. [Scripts](#scripts)
16. [Pre-commit Hooks](#pre-commit-hooks)
17. [Adapting to Your App](#adapting-to-your-app)
18. [Using with AI (CLAUDE.md, Agents, Skills & MCP)](#using-with-ai-claudemd-agents-skills--mcp)
19. [License](#license)

---

## Philosophy

- **One codebase, both mobile OSes.** Every smoke and regression test runs identically on Android (UiAutomator2) and iOS (XCUITest) via cross-platform `~accessibilityId` locators and `BaseScreen`.
- **Fast feedback first.** Typecheck, ESLint, Prettier, Vitest unit tests, and Zod API contract tests run in seconds without booting an emulator — catching logic and contract issues before mobile runners start.
- **Enterprise defaults.** Screen Object Model, Zod-validated test data, Husky + lint-staged pre-commit hooks, BrowserStack cloud config, automatic H.264 `.mp4` video recording, and a live GitHub Pages dashboard.
- **Zero brittle sleeps.** Explicit `waitForDisplayed` / `waitForExist` helpers only — never `browser.pause()`.
- **AI-ready by design.** Includes `CLAUDE.md`, specialized `agents/`, reusable `skills/`, `commands/`, and `.mcp.json` (Mobile MCP) so AI coding agents follow the exact same rules as senior QA engineers.

---

## What You Get

| Layer                 | Implementation                                                                    | Runs In                                         |
| :-------------------- | :-------------------------------------------------------------------------------- | :---------------------------------------------- |
| **Android E2E**       | Appium + UiAutomator2 + WebdriverIO 9 (Smoke, Regression & E2E)                   | Local / `ubuntu-latest` Emulator (API 34 + KVM) |
| **iOS E2E**           | Appium + XCUITest + WebdriverIO 9 (Smoke, Regression & E2E)                       | macOS / `macos-15` Simulator (Xcode 16)         |
| **API Contracts**     | Vitest + native `fetch` + **Zod** schema validation                               | Local / `ubuntu-latest` (<2s)                   |
| **Unit & Guardrails** | Vitest tests for locators, Zod schemas, Data Factory & static guardrails          | Local / `ubuntu-latest` (<1s)                   |
| **Video Evidence**    | Automatic H.264 `.mp4` per test (`startRecordingScreen` / `stopRecordingScreen`)  | Android + iOS CI -> GitHub Pages                |
| **Cloud Farm**        | Ready-to-use `config/wdio.browserstack.conf.ts`                                   | BrowserStack App Automate                       |
| **Code Quality**      | TypeScript `strict`, ESLint flat config, Prettier, Husky, lint-staged, Dependabot | Pre-commit + CI                                 |
| **AI QA Workflows**   | `CLAUDE.md`, `agents/`, `skills/`, `commands/`, `.mcp.json`                       | Claude Code / Antigravity / MCP clients         |

---

## Test Plan

### Scope & Target Application

- **App Under Test (AUT):** [WebdriverIO Native Demo App v2.2.0](https://github.com/webdriverio/native-demo-app) (`com.wdiodemoapp` on Android API 34 Emulator, `org.wdiodemoapp` on iOS 18 Simulator).
- **Test Pyramid (30 total automated checks per CI run):** 7 Unit/Guardrail checks + 3 API Contract checks + 10 Android E2E tests + 10 iOS E2E tests.

### Test Case Matrix

| ID          | Suite         | Test Case                                                | Platform      | Key Assertions                                                          | Spec File                                            |
| :---------- | :------------ | :------------------------------------------------------- | :------------ | :---------------------------------------------------------------------- | :--------------------------------------------------- |
| `TC-01`     | `@smoke`      | App launch & Home screen render                          | Android & iOS | `homeScreen.verifyLoaded()`, `isDisplayed() === true`                   | `tests/smoke/app.smoke.spec.ts`                      |
| `TC-02`     | `@smoke`      | Valid user authentication                                | Android & iOS | Native alert `'You are logged in!'` + Login screen active               | `tests/smoke/app.smoke.spec.ts`                      |
| `TC-03`     | `@regression` | Invalid email format validation                          | Android & iOS | Inline error `'Please enter a valid email address'`                     | `tests/regression/auth-and-forms.regression.spec.ts` |
| `TC-04`     | `@regression` | Short password validation                                | Android & iOS | Inline error `'Please enter at least 8 characters'`                     | `tests/regression/auth-and-forms.regression.spec.ts` |
| `TC-05`     | `@regression` | Forms text mirror & native switch toggle                 | Android & iOS | Echoed text matches input; switch toggles `ON` ↔ `OFF`                  | `tests/regression/auth-and-forms.regression.spec.ts` |
| `TC-06`     | `@regression` | Native Active button alert dialog                        | Android & iOS | Alert `'This button is active'` appears and dismisses cleanly           | `tests/regression/auth-and-forms.regression.spec.ts` |
| `TC-07`     | `@e2e`        | Dynamic Sign-Up with Zod Data Factory                    | Android & iOS | Unique credentials per run; alert `'You successfully signed up!'`       | `tests/e2e/user-journey.e2e.spec.ts`                 |
| `TC-08`     | `@e2e`        | Sign-Up password mismatch guardrail                      | Android & iOS | Blocks registration with `'Please enter the same password'`             | `tests/e2e/user-journey.e2e.spec.ts`                 |
| `TC-09`     | `@e2e`        | W3C Actions horizontal carousel swipe                    | Android & iOS | `Swipe-screen` loads; W3C touch swipe reveals `'GREAT COMMUNITY'`       | `tests/e2e/user-journey.e2e.spec.ts`                 |
| `TC-10`     | `@e2e`        | Multi-screen user journey (`Forms → Drag → Home`)        | Android & iOS | Dynamic text mirrored, Active alert dismissed, `Drag` & `Home` verified | `tests/e2e/user-journey.e2e.spec.ts`                 |
| `TC-11..13` | `@api`        | Mobile backend JSON contract checks                      | Node / CI     | HTTP `200` + Zod schema validation on `/products` & `/users`            | `tests/api/mobile-backend.api.spec.ts`               |
| `TC-14..20` | `@unit`       | Locator builders, Zod schemas, Data Factory & Guardrails | Node / CI     | Cross-platform selectors, unique users, `guardrails.violations === []`  | `tests/unit/framework.unit.spec.ts`                  |

### Entry & Exit Criteria

- **Entry Criteria:** Clean `npm ci`, zero TypeScript/ESLint/Prettier/Guardrail violations (`npm run guardrails`), and valid `.apk` / `.app` binaries downloaded in CI.
- **Exit Criteria:** 100% pass rate across Unit, API, Android E2E, and iOS E2E suites; per-test H.264 `.mp4` videos uploaded and published to the [Live GitHub Pages Dashboard](https://dpgpqa.github.io/appium-mobile-qa-pipeline/).

### Risk Mitigation

- **iOS 18 Strong Password AutoFill overlay:** CI disables `restrictedBool.allowPasswordAutoFill.value` across all 3 Simulator plists while the simulator is shut down before launching XCUITest.
- **Android Emulator ANR dialogs:** Automatically dismissed via `wdio.shared.conf.ts` hooks before session start.
- **Flaky sleeps / brittle locators:** Prevented at pre-commit and CI time by `scripts/check-guardrails.mjs`.

---

## Quick Start

```bash
# 1. Install dependencies (sets up Husky pre-commit hooks automatically)
npm ci

# 2. Run fast local quality checks (no emulator required)
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test:api

# 3. Optional — configure local app binaries & device names
cp .env.example .env.local

# 4. Run Mobile E2E (requires booted Android Emulator or iOS Simulator + binary in apps/)
npm run test:android:smoke
npm run test:ios:smoke

# 5. View the live CI dashboard & recorded Android/iOS videos
# Open https://dpgpqa.github.io/appium-mobile-qa-pipeline/
```

---

## Project Layout

```text
appium-mobile-qa-pipeline/
├── .github/
│   ├── workflows/
│   │   ├── ci.yml                      # Lint/Unit/API -> Android E2E + iOS E2E -> GitHub Pages Hub
│   │   └── security.yml                # Push & weekly npm audit
│   ├── dependabot.yml                  # Weekly npm & GitHub Actions updates
│   └── PULL_REQUEST_TEMPLATE.md        # Mobile PR checklist
├── .husky/
│   └── pre-commit                      # Runs lint-staged (ESLint + Prettier) before commit
├── config/
│   ├── wdio.shared.conf.ts             # Shared Mocha, JSON reporter, video recording & ANR hooks
│   ├── wdio.android.conf.ts            # UiAutomator2 (Android Emulator)
│   ├── wdio.ios.conf.ts                # XCUITest (iOS Simulator)
│   └── wdio.browserstack.conf.ts       # BrowserStack App Automate
├── src/
│   ├── screens/
│   │   ├── BaseScreen.ts               # Explicit waits, alert dismissal, iOS/Android keyboard helper
│   │   ├── TabBar.ts                   # Bottom navigation with accessibilityId + text fallback
│   │   ├── HomeScreen.ts               # Home screen verification
│   │   ├── LoginScreen.ts              # Login & Sign up interactions
│   │   ├── FormsScreen.ts              # Text input, native switch, Active button alert
│   │   ├── SwipeScreen.ts              # Horizontal carousel & W3C swipe navigation
│   │   └── DragScreen.ts               # Drag & Drop screen verification
│   └── utils/
│       ├── platform.ts                 # Cross-platform byAccessibilityId() & byText()
│       ├── gestures.ts                 # W3C Actions API touch gestures (swipeLeft, swipeUp)
│       ├── dataFactory.ts              # Zod-validated dynamic user & form data factory
│       └── testData.ts                 # Zod-validated JSON loaders
├── test-data/
│   ├── users.json                      # Valid & negative auth payloads
│   └── forms.json                      # Forms test assertions
├── tests/
│   ├── smoke/app.smoke.spec.ts         # Critical launch + login flows (Android & iOS)
│   ├── regression/auth-and-forms.regression.spec.ts
│   ├── e2e/user-journey.e2e.spec.ts    # Sign-Up, W3C Swipe & multi-screen E2E journeys
│   ├── api/mobile-backend.api.spec.ts  # Zod-validated mobile backend contract checks
│   └── unit/framework.unit.spec.ts     # Framework locator, schema & guardrail unit tests
├── agents/                             # AI agents (mobile-test-writer, screen-object-builder, mobile-triage)
├── skills/                             # AI skills (self-heal-mobile-locator, create-screen-object)
├── commands/                           # Runbooks (smoke-android, smoke-ios)
├── scripts/
│   ├── check-guardrails.mjs            # Enforces zero pause(), zero touchAction(), zero XPath, SOM-only tests
│   └── build-dashboard.mjs             # Generates GitHub Pages Hub + Android/iOS video gallery
├── CLAUDE.md                           # Non-negotiable engineering & AI guardrails
├── CONTRIBUTING.md                     # Contributor workflow
├── SECURITY.md                         # Secret hygiene & vulnerability policy
└── .mcp.json                           # Mobile MCP server configuration
```

---

## The Screen Object Model

All selectors and gestures live in `src/screens/` — tests in `tests/` never call `$(...)` directly.

### Base class — `src/screens/BaseScreen.ts`

```ts
export abstract class BaseScreen {
  protected abstract readonly screenId: string;

  async waitForScreen(timeout = 15_000): Promise<void> {
    const root = await $(byAccessibilityId(this.screenId));
    await root.waitForDisplayed({ timeout });
  }

  protected async tapById(id: string): Promise<void> {
    const el = await $(byAccessibilityId(id));
    await el.waitForDisplayed({ timeout: 15_000 });
    await el.click();
  }
}
```

### Non-negotiable SOM Rules

- Every screen extends `BaseScreen` and defines `protected readonly screenId`.
- Tests express user intent (`loginScreen.login(email, pass)`), never raw locators.
- Platform nuances (such as iOS keyboard dismissal or Android ANR dialogs) are encapsulated inside `BaseScreen` / `wdio.shared.conf.ts`, never leaked into specs.

---

## Test Data & Validation (Zod)

Static JSON datasets in `test-data/` are validated at runtime with **Zod** in `src/utils/testData.ts`. If a fixture is malformed, tests fail immediately with a clear schema error instead of an obscure UI timeout.

```ts
export const MobileUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});
```

---

## Tagging Strategy

| Tag           | Purpose                                             | When It Runs                    |
| :------------ | :-------------------------------------------------- | :------------------------------ |
| `@unit`       | Framework locator builders & Zod schemas            | Every push / PR (<1s)           |
| `@api`        | Backend JSON contract checks                        | Every push / PR (<2s)           |
| `@smoke`      | App launch, Home screen & core login                | Every push / PR (Android & iOS) |
| `@regression` | Validation errors, native inputs, switches & alerts | Every push / PR (Android & iOS) |
| `@e2e`        | Dynamic Sign-Up, W3C Swipe & multi-screen journeys  | Every push / PR (Android & iOS) |

---

## CLI Reference

```bash
# Fast local checks (no emulator required)
npm run typecheck
npm run lint
npm run format:check
npm run test:unit
npm run test:api

# Android (UiAutomator2)
npm run test:android:smoke
npm run test:android:regression
npm run test:android

# iOS (XCUITest)
npm run test:ios:smoke
npm run test:ios:regression
npm run test:ios

# Cloud device farm (BrowserStack)
BS_PLATFORM=android npm run test:browserstack
BS_PLATFORM=ios npm run test:browserstack

# Rebuild executive HTML dashboard locally
npm run dashboard:build
```

---

## Best Practices & Guardrails

- **Locator priority:**
  1. `byAccessibilityId('id')` (`~id` — `content-desc` on Android, `accessibilityIdentifier` on iOS).
  2. `byText('label')` (native `UiSelector` on Android, `-ios predicate string` on iOS).
  3. Never use brittle absolute XPath.
- **Zero fixed sleeps:** Never use `browser.pause()`. Always use explicit waits (`waitForDisplayed`, `waitForExist`).
- **Arrange → Act → Assert:** Keep each `it()` focused on a single user outcome.
- **Automatic diagnostics on failure:** `afterTest` logs visible accessibility labels whenever a mobile test fails so CI triage takes seconds.
- **Definition of Done (every PR):** `typecheck`, `lint`, `format:check`, `test:unit`, `test:api`, Android E2E, and iOS E2E must all pass.

---

## Branch Protection & Merge Workflow

1. Create a feature branch from `main` (`feat/...`, `fix/...`).
2. Local pre-commit hooks (`husky` + `lint-staged`) automatically run ESLint and Prettier on staged files.
3. Open a PR using `.github/PULL_REQUEST_TEMPLATE.md`.
4. Require green status checks (`Lint, Typecheck, Unit & API Tests`, `Android E2E`, `iOS E2E`) before merging into `main`.

---

## Security

- `.env.local` and `apps/` are gitignored; never commit real credentials or signing keys.
- `.github/workflows/security.yml` runs `npm audit --omit=dev --audit-level=high` on every push and weekly.
- `.github/dependabot.yml` keeps `npm` packages and GitHub Actions up to date automatically.
- See [`SECURITY.md`](SECURITY.md) for reporting guidelines.

---

## CI / CD & Live Video Reports

Every push to `main` executes:

1. **`Lint, Typecheck, Unit & API Tests`** (`ubuntu-latest`)
2. **`Android E2E (Appium + UiAutomator2)`** (`ubuntu-latest` + KVM + Android Emulator API 34) — records `.mp4` per test
3. **`iOS E2E (Appium + XCUITest)`** (`macos-15` + Xcode 16 + iOS Simulator + `ffmpeg`) — records H.264 `.mp4` per test
4. **`Deploy Mobile QA Hub to GitHub Pages`** — aggregates JSON results + copies all Android & iOS `.mp4` recordings into the live dashboard:

| Report                                                 | Live URL                                                                                                   |
| :----------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| **Appium Mobile QA Hub (KPIs + Android & iOS Videos)** | [https://dpgpqa.github.io/appium-mobile-qa-pipeline/](https://dpgpqa.github.io/appium-mobile-qa-pipeline/) |
| **Latest GitHub Actions Runs**                         | [Actions Workflow](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/ci.yml)           |

---

## Environment Variables

Copy `.env.example` to `.env.local` for local mobile runs:

```bash
ANDROID_APP_PATH=./apps/android.wdio.native.app.v2.2.0.apk
ANDROID_DEVICE_NAME=Pixel_7_API_34
IOS_APP_PATH=./apps/wdiodemoapp.app
IOS_DEVICE_NAME=iPhone 16
API_BASE_URL=https://dummyjson.com
```

---

## Scripts

| Script                    | Description                                          |
| :------------------------ | :--------------------------------------------------- |
| `npm run test:unit`       | Run Vitest framework & Zod schema unit tests         |
| `npm run test:api`        | Run Zod-validated mobile backend contract tests      |
| `npm run test:android`    | Run full Appium suite on Android Emulator            |
| `npm run test:ios`        | Run full Appium suite on iOS Simulator               |
| `npm run typecheck`       | Run TypeScript strict type-checking (`tsc --noEmit`) |
| `npm run lint`            | Run ESLint across TS & MJS files                     |
| `npm run guardrails`      | Run static QA guardrails across all TypeScript files |
| `npm run format:check`    | Verify Prettier formatting                           |
| `npm run dashboard:build` | Build HTML observability hub + video gallery         |

---

## Pre-commit Hooks

Configured with **Husky** (`.husky/pre-commit`) + **lint-staged**:

- `*.{ts,mjs}` → `eslint --fix` + `prettier --write`
- `*.{json,yml,md}` → `prettier --write`

---

## Adapting to Your App

1. Replace the APK/APP download URLs in `.github/workflows/ci.yml` and local paths in `.env.local`.
2. Update `appium:appPackage` (`config/wdio.android.conf.ts`) and `appium:bundleId` (`config/wdio.ios.conf.ts`).
3. Replace the sample screens in `src/screens/` with your app's Screen Objects using `~accessibilityId`.
4. Update `test-data/*.json` and Zod schemas in `src/utils/testData.ts`.

---

## Using with AI (CLAUDE.md, Agents, Skills & MCP)

This repository is structured for **AI-assisted QA engineering**:

- **[`CLAUDE.md`](CLAUDE.md):** System-level rules enforced by AI assistants (locator priority, zero `browser.pause`, SOM discipline, Definition of Done).
- **`agents/`:** Role prompts for [`mobile-test-writer.md`](agents/mobile-test-writer.md), [`screen-object-builder.md`](agents/screen-object-builder.md), and [`mobile-triage.md`](agents/mobile-triage.md).
- **`skills/`:** Step-by-step procedures for [`create-screen-object.md`](skills/create-screen-object.md) and [`self-heal-mobile-locator.md`](skills/self-heal-mobile-locator.md).
- **`commands/`:** Runbooks for [`smoke-android.md`](commands/smoke-android.md) and [`smoke-ios.md`](commands/smoke-ios.md).
- **[`.mcp.json`](.mcp.json):** Pre-configured `@mobilenext/mobile-mcp` server to inspect live Android/iOS view hierarchies directly from your AI assistant.

---

## License

MIT — see [`LICENSE`](LICENSE).
