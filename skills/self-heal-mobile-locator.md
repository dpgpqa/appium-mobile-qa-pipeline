# Skill: Self-Heal Mobile Locator

When an Appium mobile test fails with `no such element`:

1. Capture the active XML page source (`driver.getPageSource()`) for the failing platform.
2. Search for matching `content-desc` (Android) or `name`/`label` (iOS) near the expected screen.
3. Update the Screen Object in `src/screens/` using `byAccessibilityId()` (never XPath).
4. Verify cross-platform parity on both Android and iOS configs.
