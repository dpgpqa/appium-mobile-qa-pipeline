import crypto from 'node:crypto';
import { MobileUserSchema } from './testData.ts';

export interface GeneratedUser {
  email: string;
  password: string;
  mismatchedPassword: string;
}

/**
 * Generates unique, Zod-validated mobile test credentials per test run
 * to prevent state collisions across parallel or repeated executions.
 */
export function createRandomUser(prefix = 'qa.e2e'): GeneratedUser {
  const suffix = crypto.randomBytes(4).toString('hex');
  const candidate = {
    email: `${prefix}.${suffix}@example.com`,
    password: `MobilePass${suffix}9`,
  };
  const validated = MobileUserSchema.parse(candidate);
  return {
    ...validated,
    mismatchedPassword: `WrongPass${suffix}0`,
  };
}

export function createDynamicFormText(prefix = 'E2E Mobile'): string {
  const suffix = crypto.randomBytes(3).toString('hex');
  return `${prefix} ${suffix}`;
}
