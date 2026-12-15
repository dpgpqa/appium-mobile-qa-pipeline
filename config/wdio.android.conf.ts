import path from 'node:path';
import { sharedConfig } from './wdio.shared.conf.ts';

process.env.MOBILE_PLATFORM = 'android';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  port: 4723,
  services: process.env.APPIUM_EXTERNAL
    ? []
    : [
        [
          'appium',
          {
            command: 'appium',
            args: {
              relaxedSecurity: true,
              logLevel: 'warn',
            },
          },
        ],
      ],
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Android Emulator',
      'appium:app': path.resolve(
        process.env.ANDROID_APP_PATH || './apps/android.wdio.native.app.v2.2.0.apk'
      ),
      'appium:appPackage': 'com.wdiodemoapp',
      'appium:appWaitActivity': '*',
      'appium:orientation': 'PORTRAIT',
      'appium:newCommandTimeout': 240,
      'appium:autoGrantPermissions': true,
      'appium:ignoreHiddenApiPolicyError': true,
      'appium:noReset': false,
    },
  ],
};
