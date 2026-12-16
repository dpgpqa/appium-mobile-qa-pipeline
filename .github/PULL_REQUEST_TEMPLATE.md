## Summary

<!-- Briefly describe what this PR adds or fixes -->

## Platform Coverage

- [ ] Android (UiAutomator2)
- [ ] iOS (XCUITest)
- [ ] API / Unit

## Quality Checklist

- [ ] No raw selectors in test files (all locators live in `src/screens/`)
- [ ] No `browser.pause()` or fixed sleeps
- [ ] `npm run typecheck`, `npm run lint`, `npm run format:check`, and `npm run test:unit` pass locally
- [ ] Cross-platform parity verified in GitHub Actions CI
