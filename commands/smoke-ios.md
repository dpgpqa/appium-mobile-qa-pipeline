# Command: Run iOS Smoke Suite

1. Ensure an iOS Simulator is booted (`xcrun simctl list devices booted`) and `apps/wdiodemoapp.app` exists.
2. Run `npm run test:ios:smoke`.
3. Inspect JSON results in `reports/wdio/` and rebuild the dashboard with `npm run dashboard:build`.
