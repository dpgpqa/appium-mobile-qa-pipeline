import { BaseScreen } from './BaseScreen.ts';

export class FormsScreen extends BaseScreen {
  protected readonly screenId = 'Forms-screen';

  async enterText(value: string): Promise<string> {
    await this.waitForScreen();
    await this.typeById('text-input', value);
    await this.hideKeyboardIfOpen();
    return this.getTextById('input-text-result');
  }

  async toggleSwitch(): Promise<string> {
    await this.tapById('switch');
    return this.getTextById('switch-text');
  }

  async getSwitchLabel(): Promise<string> {
    return this.getTextById('switch-text');
  }

  async tapActiveButton(): Promise<void> {
    await this.tapById('button-Active');
  }
}

export const formsScreen = new FormsScreen();
