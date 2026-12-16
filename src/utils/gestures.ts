/**
 * Cross-platform W3C Actions touch gestures for Appium 2+ (UiAutomator2 & XCUITest).
 * Replaces deprecated Appium 1 `touchAction()` APIs.
 */

export interface SwipeCoordinates {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

export async function performSwipe(coords: SwipeCoordinates, durationMs = 500): Promise<void> {
  await driver.performActions([
    {
      type: 'pointer',
      id: 'finger1',
      parameters: { pointerType: 'touch' },
      actions: [
        {
          type: 'pointerMove',
          duration: 0,
          x: Math.round(coords.startX),
          y: Math.round(coords.startY),
        },
        { type: 'pointerDown', button: 0 },
        { type: 'pause', duration: 100 },
        {
          type: 'pointerMove',
          duration: durationMs,
          x: Math.round(coords.endX),
          y: Math.round(coords.endY),
        },
        { type: 'pointerUp', button: 0 },
      ],
    },
  ]);
  await driver.releaseActions();
}

export async function swipeLeft(yRatio = 0.65): Promise<void> {
  const { width, height } = await driver.getWindowRect();
  await performSwipe({
    startX: width * 0.82,
    startY: height * yRatio,
    endX: width * 0.18,
    endY: height * yRatio,
  });
}

export async function swipeUp(xRatio = 0.5): Promise<void> {
  const { width, height } = await driver.getWindowRect();
  await performSwipe({
    startX: width * xRatio,
    startY: height * 0.78,
    endX: width * xRatio,
    endY: height * 0.22,
  });
}
