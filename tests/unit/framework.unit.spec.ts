import { describe, it, expect } from 'vitest';
import { createDynamicFormText, createRandomUser } from '../../src/utils/dataFactory.ts';
import { byAccessibilityId, byText } from '../../src/utils/platform.ts';
import { getFormsData, getUsersData } from '../../src/utils/testData.ts';
import { runGuardrailAudit } from '../../scripts/check-guardrails.mjs';

describe('@unit Mobile Framework Primitives & Data Schemas', () => {
  it('formats cross-platform accessibility IDs with tilde prefix', () => {
    expect(byAccessibilityId('input-email')).toBe('~input-email');
    expect(byAccessibilityId('button-LOGIN')).toBe('~button-LOGIN');
  });

  it('builds UiAutomator2 selector for Android text matching', () => {
    expect(byText('You are logged in!', 'android')).toBe(
      'android=new UiSelector().textContains("You are logged in!")'
    );
  });

  it('builds iOS Predicate String selector for iOS text matching', () => {
    expect(byText('You are logged in!', 'ios')).toBe(
      '-ios predicate string:label CONTAINS "You are logged in!" OR name CONTAINS "You are logged in!" OR value CONTAINS "You are logged in!"'
    );
  });

  it('validates users.json against Zod schema', () => {
    const users = getUsersData();
    expect(users.valid.email).toContain('@');
    expect(users.valid.password.length).toBeGreaterThanOrEqual(8);
    expect(users.invalidEmail.expectedError).toBeTruthy();
  });

  it('validates forms.json against Zod schema', () => {
    const forms = getFormsData();
    expect(forms.sampleText.length).toBeGreaterThan(0);
    expect(forms.switchOnLabel).toContain('OFF');
  });

  it('generates unique Zod-valid random users and form payloads', () => {
    const u1 = createRandomUser();
    const u2 = createRandomUser();
    expect(u1.email).not.toBe(u2.email);
    expect(u1.password.length).toBeGreaterThanOrEqual(8);
    expect(u1.mismatchedPassword).not.toBe(u1.password);
    expect(createDynamicFormText('QA')).toMatch(/^QA [a-f0-9]{6}$/);
  });

  it('enforces all automated QA guardrails with zero violations', () => {
    const audit = runGuardrailAudit();
    expect(audit.scannedFiles).toBeGreaterThanOrEqual(10);
    expect(audit.violations).toEqual([]);
  });
});
