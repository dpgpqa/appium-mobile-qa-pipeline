# Appium Mobile QA Pipeline (Android & iOS)

[![CI](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/ci.yml/badge.svg)](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/ci.yml)
[![Security](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/security.yml/badge.svg)](https://github.com/dpgpqa/appium-mobile-qa-pipeline/actions/workflows/security.yml)
[![Appium 2](https://img.shields.io/badge/Appium-2.x-662D91?logo=appium)](https://appium.io/)
[![Android & iOS](https://img.shields.io/badge/Platforms-Android%20%7C%20iOS-10B981)](https://webdriver.io/)
[![Live Dashboard](https://img.shields.io/badge/Live_Dashboard-GitHub_Pages-3B82F6?logo=github)](https://dpgpqa.github.io/appium-mobile-qa-pipeline/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Cross-platform **Mobile QA Automation Pipeline** built with **Appium 2 + WebdriverIO 9 + TypeScript**, executing identical test suites against **Android (UiAutomator2)** and **iOS (XCUITest)** in GitHub Actions, paired with **AI-assisted QA workflows** (`CLAUDE.md`, agents, skills, commands, and Mobile MCP).

---

## Highlights

- **True Cross-Platform Parity:** Single Screen Object Model (`src/screens/`) running on both **Android Emulator (API 34)** and **iOS Simulator (Xcode 16)** with zero platform branching in test files.
- **Accessibility-First Locators:** `~accessibilityId` prioritized over native UiAutomator2 / iOS Predicate String fallbacks — zero brittle XPath, zero `browser.pause()`.
- **Multi-Layer Pyramid:** Mobile E2E (Smoke + Regression), API Contract Tests (Zod), and Framework Unit Tests (Vitest).
- **Cloud Device Farm Ready:** Pre-configured BrowserStack App Automate config (`config/wdio.browserstack.conf.ts`).
- **AI-Assisted QA Engineering:** Built-in `CLAUDE.md`, specialized `agents/`, reusable `skills/`, `commands/`, and `.mcp.json` for AI-driven screen scaffolding, locator self-healing, and CI failure triage.
- **Live Quality Observability Hub:** Automated GitHub Pages dashboard aggregating real Android, iOS, API, and Unit results on every push to `main`.

---

## Quick Start

```bash
# 1. Install dependencies
npm ci

# 2. Run fast local quality checks (no emulator required)
npm run typecheck
npm run lint
npm run test:unit
npm run test:api

# 3. Run Mobile E2E (requires booted Android Emulator or iOS Simulator + app binary in apps/)
npm run test:android:smoke
npm run test:ios:smoke
```

---

## Project Layout

```text
appium-mobile-qa-pipeline/
├── .github/workflows/
│   ├── ci.yml                     # Lint/Unit/API -> Android E2E + iOS E2E -> GitHub Pages Hub
│   └── security.yml               # Weekly & push dependency audit
├── config/
│   ├── wdio.shared.conf.ts        # Shared Mocha + JSON reporter config
│   ├── wdio.android.conf.ts       # UiAutomator2 (Android Emulator)
│   ├── wdio.ios.conf.ts           # XCUITest (iOS Simulator)
│   └── wdio.browserstack.conf.ts  # BrowserStack App Automate
├── src/
│   ├── screens/                   # Cross-platform Screen Object Model (BaseScreen, Home, Login, Forms, TabBar)
│   └── utils/                     # Platform locator builders & Zod test-data schemas
├── tests/
│   ├── smoke/                     # Critical Android & iOS launch + login flows
│   ├── regression/                # Auth validation & native forms (input, switch, alerts)
│   ├── api/                       # Mobile backend contract tests (Zod)
│   └── unit/                      # Framework & schema unit tests (Vitest)
├── agents/                        # AI agents (mobile-test-writer, screen-object-builder, mobile-triage)
├── skills/                        # AI skills (self-heal-mobile-locator, create-screen-object)
├── commands/                      # Runbooks (smoke-android, smoke-ios)
├── scripts/build-dashboard.mjs    # Generates the GitHub Pages executive QA dashboard
├── CLAUDE.md                      # AI engineering guardrails
└── .mcp.json                      # Mobile MCP server configuration
```

---

## Live Reports & CI Matrix

| Suite           | Platform / Runner                                        | Trigger   | Report                                                            |
| :-------------- | :------------------------------------------------------- | :-------- | :---------------------------------------------------------------- |
| **Android E2E** | `ubuntu-latest` (Android Emulator API 34 + UiAutomator2) | Push / PR | [Live Hub →](https://dpgpqa.github.io/appium-mobile-qa-pipeline/) |
| **iOS E2E**     | `macos-15` (iOS Simulator + XCUITest)                    | Push / PR | [Live Hub →](https://dpgpqa.github.io/appium-mobile-qa-pipeline/) |
| **API & Unit**  | `ubuntu-latest` (Vitest + Zod)                           | Push / PR | [Live Hub →](https://dpgpqa.github.io/appium-mobile-qa-pipeline/) |

---

## License

MIT — see [LICENSE](LICENSE).
