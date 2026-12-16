import { BaseScreen } from './BaseScreen.ts';
import { byAccessibilityId, byText, getPlatform } from '../utils/platform.ts';

export class LoginScreen extends BaseScreen {
  protected readonly screenId = 'Login-screen';

  async switchToLoginTab(): Promise<void> {
    const tab = await $(byAccessibilityId('button-login-container'));
    if (await tab.isDisplayed()) {
      await tab.click();
    }
  }

  async switchToSignUpTab(): Promise<void> {
    const tab = await $(byAccessibilityId('button-sign-up-container'));
    await tab.waitForDisplayed({ timeout: 10_000 });
    await tab.click();
    const repeatPassword = await $(byAccessibilityId('input-repeat-password'));
    await repeatPassword.waitForDisplayed({ timeout: 10_000 });
  }

  async login(email: string, password: string): Promise<void> {
    await this.waitForScreen();
    await this.typeById('input-email', email);
    await this.typeById('input-password', password);
    await this.hideKeyboardIfOpen();
    if (getPlatform() === 'ios') {
      const formTitle = await $(byText('Login / Sign up Form'));
      if (await formTitle.isDisplayed()) {
        await formTitle.click();
      }
      const loginBtn = await $(byAccessibilityId('button-LOGIN'));
      await loginBtn.waitForExist({ timeout: 15_000 });
      await loginBtn.click();
      return;
    }
    await this.tapById('button-LOGIN');
  }

  async signUp(email: string, password: string, repeatPassword = password): Promise<void> {
    await this.waitForScreen();
    await this.switchToSignUpTab();
    await this.typeById('input-email', email);
    await this.typeById('input-password', password);
    await this.typeById('input-repeat-password', repeatPassword);
    await this.hideKeyboardIfOpen();
    if (getPlatform() === 'ios') {
      const formTitle = await $(byText('Login / Sign up Form'));
      if (await formTitle.isDisplayed()) {
        await formTitle.click();
      }
      const signUpBtn = await $(byAccessibilityId('button-SIGN UP'));
      await signUpBtn.waitForExist({ timeout: 15_000 });
      await signUpBtn.click();
      return;
    }
    await this.tapById('button-SIGN UP');
  }
}

export const loginScreen = new LoginScreen();
