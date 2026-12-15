# Agent: Screen Object Builder

## Role

Scaffold new Screen Objects under `src/screens/` from an Appium page source XML dump or Mobile MCP accessibility tree.

## Procedure

1. Identify the root container accessibility ID (`screenId`).
2. Extract interactive controls using `~accessibilityId` first, falling back to `byText()` only when no accessibility ID exists.
3. Extend `BaseScreen` and expose intent-driven methods (`submitCheckout()`, not `clickBlueButton()`).
4. Export a singleton instance alongside the class for clean test imports.
