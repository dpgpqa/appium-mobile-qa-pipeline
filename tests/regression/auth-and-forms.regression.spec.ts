import { expect } from '@wdio/globals';
import { loginScreen } from '../../src/screens/LoginScreen.ts';
import { formsScreen } from '../../src/screens/FormsScreen.ts';
import { tabBar } from '../../src/screens/TabBar.ts';
import { getFormsData, getUsersData } from '../../src/utils/testData.ts';

describe('@regression Auth Validation & Native Forms (Android & iOS)', () => {
  const users = getUsersData();
  const forms = getFormsData();

  it('shows validation error for invalid email format', async () => {
    await tabBar.open('Login');
    await loginScreen.login(users.invalidEmail.email, users.invalidEmail.password);
    await loginScreen.waitForText(users.invalidEmail.expectedError);
  });

  it('shows validation error for short password', async () => {
    await tabBar.open('Login');
    await loginScreen.login(users.shortPassword.email, users.shortPassword.password);
    await loginScreen.waitForText(users.shortPassword.expectedError);
  });

  it('mirrors text input and toggles native switch on Forms screen', async () => {
    await tabBar.open('Forms');
    const echoed = await formsScreen.enterText(forms.sampleText);
    expect(echoed).toContain(forms.sampleText);

    const afterToggleOn = await formsScreen.toggleSwitch();
    expect(afterToggleOn).toContain(forms.switchOnLabel);

    const afterToggleOff = await formsScreen.toggleSwitch();
    expect(afterToggleOff).toContain(forms.switchOffLabel);
  });

  it('triggers and dismisses the native Active button alert', async () => {
    if (!(await formsScreen.isDisplayed())) {
      await tabBar.open('Forms');
    }
    await formsScreen.tapActiveButton();
    await formsScreen.dismissAlert(forms.activeAlertText);
  });
});
