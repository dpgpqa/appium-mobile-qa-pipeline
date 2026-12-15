import fs from 'node:fs';
import path from 'node:path';
import { z } from 'zod';

export const MobileUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const InvalidUserSchema = z.object({
  email: z.string(),
  password: z.string(),
  expectedError: z.string().min(1),
});

export const UsersDatasetSchema = z.object({
  valid: MobileUserSchema,
  invalidEmail: InvalidUserSchema,
  shortPassword: InvalidUserSchema,
});

export const FormsDatasetSchema = z.object({
  sampleText: z.string().min(1),
  switchOnLabel: z.string().min(1),
  switchOffLabel: z.string().min(1),
  activeAlertText: z.string().min(1),
});

export type UsersDataset = z.infer<typeof UsersDatasetSchema>;
export type FormsDataset = z.infer<typeof FormsDatasetSchema>;

function loadJson(relativePath: string): unknown {
  const fullPath = path.resolve(process.cwd(), relativePath);
  return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

export function getUsersData(): UsersDataset {
  return UsersDatasetSchema.parse(loadJson('test-data/users.json'));
}

export function getFormsData(): FormsDataset {
  return FormsDatasetSchema.parse(loadJson('test-data/forms.json'));
}
