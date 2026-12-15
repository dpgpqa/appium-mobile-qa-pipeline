export type MobilePlatform = 'android' | 'ios';

/**
 * Resolves the active platform from WebdriverIO driver or environment fallback.
 */
export function getPlatform(): MobilePlatform {
  if (typeof driver !== 'undefined' && typeof driver.isIOS === 'boolean') {
    return driver.isIOS ? 'ios' : 'android';
  }
  return process.env.MOBILE_PLATFORM === 'ios' ? 'ios' : 'android';
}

/**
 * Cross-platform accessibility ID selector (~id).
 * Maps to `content-desc` on Android (UiAutomator2) and `accessibilityIdentifier` on iOS (XCUITest).
 */
export function byAccessibilityId(id: string): string {
  return `~${id}`;
}

/**
 * Cross-platform text selector using native UiAutomator2 / iOS Predicate String strategies.
 */
export function byText(text: string, platform: MobilePlatform = getPlatform()): string {
  const escaped = text.replace(/"/g, '\\"');
  if (platform === 'ios') {
    return `-ios predicate string:label CONTAINS "${escaped}" OR name CONTAINS "${escaped}" OR value CONTAINS "${escaped}"`;
  }
  return `android=new UiSelector().textContains("${escaped}")`;
}
