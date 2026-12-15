import { sharedConfig } from './wdio.shared.conf.ts';

const isIOS = process.env.BS_PLATFORM === 'ios';

export const config: WebdriverIO.Config = {
  ...sharedConfig,
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  hostname: 'hub.browserstack.com',
  capabilities: [
    isIOS
      ? {
          platformName: 'iOS',
          'appium:automationName': 'XCUITest',
          'appium:deviceName': process.env.IOS_DEVICE_NAME || 'iPhone 16',
          'appium:platformVersion': process.env.IOS_PLATFORM_VERSION || '18',
          'appium:app': process.env.BROWSERSTACK_IOS_APP,
          'bstack:options': {
            projectName: 'Appium Mobile QA Pipeline',
            buildName: `iOS CI #${process.env.GITHUB_RUN_ID || 'local'}`,
            debug: true,
            networkLogs: true,
          },
        }
      : {
          platformName: 'Android',
          'appium:automationName': 'UiAutomator2',
          'appium:deviceName': process.env.ANDROID_DEVICE_NAME || 'Google Pixel 8',
          'appium:platformVersion': process.env.ANDROID_PLATFORM_VERSION || '14.0',
          'appium:app': process.env.BROWSERSTACK_ANDROID_APP,
          'bstack:options': {
            projectName: 'Appium Mobile QA Pipeline',
            buildName: `Android CI #${process.env.GITHUB_RUN_ID || 'local'}`,
            debug: true,
            networkLogs: true,
          },
        },
  ],
};
