import { byAccessibilityId, byText } from '../utils/platform.ts';

export type TabName = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

export class TabBar {
  async open(tab: TabName): Promise<void> {
    const byId = await $(byAccessibilityId(tab));
    if (await byId.isDisplayed()) {
      await byId.click();
      return;
    }
    const byLabel = await $(byText(tab));
    await byLabel.waitForDisplayed({ timeout: 15_000 });
    await byLabel.click();
  }
}

export const tabBar = new TabBar();
