import { expect } from '@wdio/globals';
import { homeScreen } from '../../src/screens/HomeScreen.ts';
import { loginScreen } from '../../src/screens/LoginScreen.ts';
import { tabBar } from '../../src/screens/TabBar.ts';
import { getUsersData } from '../../src/utils/testData.ts';

describe('@smoke Mobile App Core Flows (Android & iOS)', () => {
  const users = getUsersData();

  it('launches and renders the Home screen', async () => {
    await homeScreen.verifyLoaded();
    expect(await homeScreen.isDisplayed()).toBe(true);
  });

  it('navigates to Login and authenticates with valid credentials', async () => {
    await tabBar.open('Login');
    await loginScreen.login(users.valid.email, users.valid.password);
    await loginScreen.dismissAlert('You are logged in!');
    expect(await loginScreen.isDisplayed()).toBe(true);
  });
});
