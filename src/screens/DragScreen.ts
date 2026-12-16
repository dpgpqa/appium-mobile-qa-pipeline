import { BaseScreen } from './BaseScreen.ts';

export class DragScreen extends BaseScreen {
  protected readonly screenId = 'Drag-drop-screen';

  async verifyLoaded(): Promise<void> {
    await this.waitForScreen();
    await this.waitForText('Drag and Drop');
  }

  async tapRenew(): Promise<void> {
    await this.tapById('renew');
  }
}

export const dragScreen = new DragScreen();
