import { BaseScreen } from './BaseScreen.ts';

export class HomeScreen extends BaseScreen {
  protected readonly screenId = 'Home-screen';

  async verifyLoaded(): Promise<void> {
    await this.waitForScreen();
    await this.waitForText('WEBDRIVER');
  }
}

export const homeScreen = new HomeScreen();
