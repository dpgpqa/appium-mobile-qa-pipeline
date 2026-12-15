import { byAccessibilityId } from '../utils/platform.ts';

export type TabName = 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag';

export class TabBar {
  async open(tab: TabName): Promise<void> {
    const el = await $(byAccessibilityId(tab));
    await el.waitForDisplayed({ timeout: 15_000 });
    await el.click();
  }
}

export const tabBar = new TabBar();
