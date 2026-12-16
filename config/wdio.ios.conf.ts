import path from 'node:path';
import { sharedConfig } from './wdio.shared.conf.ts';

process.env.MOBILE_PLATFORM = 'ios';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  connectionRetryTimeout: 300_000,
  connectionRetryCount: 1,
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
      platformName: 'iOS',
      'appium:automationName': 'XCUITest',
      'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 16',
      ...(process.env.IOS_UDID ? { 'appium:udid': process.env.IOS_UDID } : {}),
      ...(process.env.IOS_PLATFORM_VERSION
        ? { 'appium:platformVersion': process.env.IOS_PLATFORM_VERSION }
        : {}),
      'appium:app': path.resolve(process.env.IOS_APP_PATH || './apps/wdiodemoapp.app'),
      'appium:bundleId': 'org.wdiodemoapp',
      'appium:newCommandTimeout': 240,
      'appium:wdaLaunchTimeout': 300_000,
      'appium:wdaConnectionTimeout': 300_000,
      'appium:maxTypingFrequency': 15,
      'appium:noReset': false,
    },
  ],
};
