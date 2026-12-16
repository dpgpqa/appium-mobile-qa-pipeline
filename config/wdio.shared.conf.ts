import type { Options } from '@wdio/types';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

export const sharedConfig: Omit<Options.Testrunner, 'capabilities'> = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  specs: ['../tests/smoke/**/*.spec.ts', '../tests/regression/**/*.spec.ts'],
  suites: {
    smoke: ['../tests/smoke/**/*.spec.ts'],
    regression: ['../tests/regression/**/*.spec.ts'],
  },
  maxInstances: 1,
  logLevel: process.env.CI ? 'warn' : 'info',
  bail: 0,
  waitforTimeout: 15_000,
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 2,
  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 90_000,
  },
  reporters: [
    'spec',
    [
      'json',
      {
        outputDir: process.env.WDIO_REPORT_DIR || './reports/wdio',
        outputFileFormat: (opts: { cid: string }) =>
          `results-${process.env.MOBILE_PLATFORM || 'mobile'}-${opts.cid}.json`,
      },
    ],
  ],
  before: async () => {
    if (typeof driver !== 'undefined' && !driver.isIOS) {
      try {
        const closeAnr = await $('android=new UiSelector().text("Close app")');
        if (await closeAnr.isDisplayed()) {
          await closeAnr.click();
          await driver.activateApp('com.wdiodemoapp');
        }
      } catch {
        // No system ANR dialog present
      }
    }
  },
  afterTest: async (_test, _context, { passed }) => {
    if (!passed && typeof driver !== 'undefined') {
      try {
        const source = await driver.getPageSource();
        const labels = [...source.matchAll(/(?:content-desc|text|name|label)="([^"]+)"/g)]
          .map((m) => m[1])
          .filter(Boolean)
          .slice(0, 30);
        console.warn('[Mobile Diagnostics] Visible labels:', labels.join(' | '));
      } catch {
        // Ignore diagnostics failure
      }
    }
  },
};
