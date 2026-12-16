import { BaseScreen } from './BaseScreen.ts';
import { swipeLeft, swipeUp } from '../utils/gestures.ts';

export class SwipeScreen extends BaseScreen {
  protected readonly screenId = 'Swipe-screen';

  async verifyLoaded(): Promise<void> {
    await this.waitForScreen();
    await this.waitForText('Swipe horizontal');
  }

  async swipeCarouselNext(): Promise<void> {
    await swipeLeft(0.68);
  }

  async scrollDown(): Promise<void> {
    await swipeUp(0.5);
  }
}

export const swipeScreen = new SwipeScreen();
