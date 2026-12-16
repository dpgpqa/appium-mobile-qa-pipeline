import console from 'node:console';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

function collectTsFiles(dir) {
  const files = [];
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...collectTsFiles(full));
    else if (entry.name.endsWith('.ts')) files.push(full);
  }
  return files;
}

export function runGuardrailAudit(rootDir = process.cwd()) {
  const violations = [];
  const srcFiles = collectTsFiles(path.join(rootDir, 'src'));
  const testFiles = collectTsFiles(path.join(rootDir, 'tests'));

  for (const file of [...srcFiles, ...testFiles]) {
    const rel = path.relative(rootDir, file);
    const content = fs.readFileSync(file, 'utf8');

    if (/\b(?:browser|driver)\.pause\s*\(/.test(content)) {
      violations.push(`${rel}: forbidden fixed sleep (browser.pause / driver.pause)`);
    }
    if (/\b(?:browser|driver)\.touchAction\s*\(/.test(content)) {
      violations.push(
        `${rel}: deprecated Appium 1 touchAction() — use W3C performActions in src/utils/gestures.ts`
      );
    }
    if (/\/\/(?:android\.widget\.|XCUIElementType)/.test(content)) {
      violations.push(
        `${rel}: brittle absolute XPath detected — use byAccessibilityId() or byText()`
      );
    }
  }

  for (const file of testFiles) {
    const rel = path.relative(rootDir, file);
    if (rel.includes(`${path.sep}unit${path.sep}`) || rel.includes('/unit/')) continue;
    const content = fs.readFileSync(file, 'utf8');
    if (/\b\$\s*\(|\b\$\$\s*\(/.test(content)) {
      violations.push(
        `${rel}: raw selector $() / $$() inside test file — move locators to src/screens/`
      );
    }
  }

  return { scannedFiles: srcFiles.length + testFiles.length, violations };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { scannedFiles, violations } = runGuardrailAudit();
  if (violations.length > 0) {
    for (const v of violations) console.error(`GUARDRAIL VIOLATION: ${v}`);
    process.exit(1);
  }
  console.log(`Guardrails passed across ${scannedFiles} TypeScript files — 0 violations.`);
}
