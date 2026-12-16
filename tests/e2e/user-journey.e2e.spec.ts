import { expect } from '@wdio/globals';
import { dragScreen } from '../../src/screens/DragScreen.ts';
import { formsScreen } from '../../src/screens/FormsScreen.ts';
import { homeScreen } from '../../src/screens/HomeScreen.ts';
import { loginScreen } from '../../src/screens/LoginScreen.ts';
import { swipeScreen } from '../../src/screens/SwipeScreen.ts';
import { tabBar } from '../../src/screens/TabBar.ts';
import { createDynamicFormText, createRandomUser } from '../../src/utils/dataFactory.ts';
import { getFormsData } from '../../src/utils/testData.ts';

describe('@e2e Cross-Platform End-to-End Mobile Journeys (Android & iOS)', () => {
  const forms = getFormsData();

  it('completes a full dynamic Sign-Up E2E flow with confirmation alert', async () => {
    const newUser = createRandomUser('signup');
    await tabBar.open('Login');
    await loginScreen.signUp(newUser.email, newUser.password);
    await loginScreen.dismissAlert('You successfully signed up!');
    expect(await loginScreen.isDisplayed()).toBe(true);
  });

  it('blocks Sign-Up when password confirmation does not match', async () => {
    const newUser = createRandomUser('mismatch');
    await tabBar.open('Login');
    await loginScreen.signUp(newUser.email, newUser.password, newUser.mismatchedPassword);
    await loginScreen.waitForText('Please enter the same password');
  });

  it('navigates Swipe carousel using W3C touch gestures', async () => {
    await tabBar.open('Swipe');
    await swipeScreen.verifyLoaded();
    await swipeScreen.swipeCarouselNext();
    await swipeScreen.waitForText('GREAT COMMUNITY');
  });

  it('completes a multi-screen E2E user journey across Home, Forms, Drag, and back', async () => {
    const dynamicText = createDynamicFormText('Journey');

    await tabBar.open('Forms');
    const echoed = await formsScreen.enterText(dynamicText);
    expect(echoed).toContain(dynamicText);
    await formsScreen.tapActiveButton();
    await formsScreen.dismissAlert(forms.activeAlertText);

    await tabBar.open('Drag');
    await dragScreen.verifyLoaded();
    await dragScreen.tapRenew();

    await tabBar.open('Home');
    await homeScreen.verifyLoaded();
    expect(await homeScreen.isDisplayed()).toBe(true);
  });
});
