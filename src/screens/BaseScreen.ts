import { byAccessibilityId, byText, getPlatform } from '../utils/platform.ts';

const DEFAULT_TIMEOUT = 15_000;

export abstract class BaseScreen {
  protected abstract readonly screenId: string;

  async waitForScreen(timeout = DEFAULT_TIMEOUT): Promise<void> {
    const root = await $(byAccessibilityId(this.screenId));
    await root.waitForDisplayed({ timeout });
  }

  async isDisplayed(): Promise<boolean> {
    const root = await $(byAccessibilityId(this.screenId));
    return root.isDisplayed();
  }

  protected async tapById(id: string, timeout = DEFAULT_TIMEOUT): Promise<void> {
    const el = await $(byAccessibilityId(id));
    await el.waitForDisplayed({ timeout });
    await el.click();
  }

  protected async typeById(id: string, value: string, timeout = DEFAULT_TIMEOUT): Promise<void> {
    const el = await $(byAccessibilityId(id));
    await el.waitForDisplayed({ timeout });
    await el.click();
    await el.setValue(value);
  }

  protected async getTextById(id: string, timeout = DEFAULT_TIMEOUT): Promise<string> {
    const el = await $(byAccessibilityId(id));
    await el.waitForDisplayed({ timeout });
    return el.getText();
  }

  async waitForText(text: string, timeout = DEFAULT_TIMEOUT): Promise<void> {
    const el = await $(byText(text));
    await el.waitForDisplayed({ timeout });
  }

  async dismissAlert(expectedText?: string): Promise<void> {
    if (expectedText) {
      await this.waitForText(expectedText);
    }
    if (getPlatform() === 'ios') {
      const okBtn = await $(byAccessibilityId('OK'));
      if (await okBtn.isDisplayed()) {
        await okBtn.click();
        return;
      }
      await driver.acceptAlert();
      return;
    }
    const androidOk = await $('id=android:id/button1');
    await androidOk.waitForDisplayed({ timeout: DEFAULT_TIMEOUT });
    await androidOk.click();
  }

  async hideKeyboardIfOpen(): Promise<void> {
    try {
      if (!(await driver.isKeyboardShown())) return;
      if (getPlatform() === 'ios') {
        const returnKey = await $(byAccessibilityId('Return'));
        if (await returnKey.isDisplayed()) {
          await returnKey.click();
          return;
        }
        const doneKey = await $(byAccessibilityId('Done'));
        if (await doneKey.isDisplayed()) {
          await doneKey.click();
          return;
        }
      }
      await driver.hideKeyboard();
    } catch {
      // Safe no-op when keyboard is already hidden or managed by OS
    }
  }
}
