import fs from 'node:fs';
import path from 'node:path';
import type { Options } from '@wdio/types';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

export const sharedConfig: Omit<Options.Testrunner, 'capabilities'> = {
  runner: 'local',
  tsConfigPath: './tsconfig.json',
  specs: [
    '../tests/smoke/**/*.spec.ts',
    '../tests/regression/**/*.spec.ts',
    '../tests/e2e/**/*.spec.ts',
  ],
  suites: {
    smoke: ['../tests/smoke/**/*.spec.ts'],
    regression: ['../tests/regression/**/*.spec.ts'],
    e2e: ['../tests/e2e/**/*.spec.ts'],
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
    timeout: 150_000,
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
  beforeTest: async () => {
    if (typeof driver !== 'undefined') {
      try {
        if (driver.isIOS) {
          await driver.startRecordingScreen({
            videoType: 'libx264',
            videoFps: 10,
            timeLimit: '180',
            forceRestart: true,
          });
        } else {
          await driver.startRecordingScreen({
            bitRate: 2_000_000,
            timeLimit: '180',
            forceRestart: true,
          });
        }
      } catch {
        // Recording is optional when ffmpeg/screenrecord is unavailable
      }
    }
  },
  afterTest: async (test, _context, { passed }) => {
    if (typeof driver !== 'undefined') {
      try {
        const videoBase64 = await driver.stopRecordingScreen();
        if (videoBase64) {
          const platform = driver.isIOS ? 'ios' : 'android';
          const outDir = path.resolve(process.cwd(), 'reports', 'videos', platform);
          fs.mkdirSync(outDir, { recursive: true });
          const fileName = `${slugify(test.title || 'test')}.mp4`;
          fs.writeFileSync(path.join(outDir, fileName), Buffer.from(videoBase64, 'base64'));
        }
      } catch {
        // Ignore if recording was not active
      }
    }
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
