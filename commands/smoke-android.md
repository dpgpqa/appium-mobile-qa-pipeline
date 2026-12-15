# Command: Run Android Smoke Suite

1. Ensure an Android Emulator is running (`adb devices`) and `apps/android.wdio.native.app.v2.2.0.apk` exists.
2. Run `npm run test:android:smoke`.
3. Inspect JSON results in `reports/wdio/` and rebuild the dashboard with `npm run dashboard:build`.
