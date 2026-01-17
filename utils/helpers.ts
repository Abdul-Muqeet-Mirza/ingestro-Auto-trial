// utils/helpers.ts
import { Page } from '@playwright/test';
export async function logWithColor(message: string, color: 'green' | 'red' | 'yellow' = 'green') {
  const colors = { green: '\x1b[32m', red: '\x1b[31m', yellow: '\x1b[33m' };
  console.log(`${colors[color]}%s\x1b[0m`, message);
}
export async function waitForCondition(page: Page, condition: () => Promise<boolean>, timeoutMs = 30000, intervalMs = 500) {
  const endTime = Date.now() + timeoutMs;
  while (Date.now() < endTime) {
    if (await condition()) return true;
    await page.waitForTimeout(intervalMs);
  }
    throw new Error('Condition not met within timeout');

}

export async function retry<T>(
  fn: () => Promise<T>,
  maxAttempts = 3,
  delayMs = 1200
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt === maxAttempts) throw err;
      await new Promise(r => setTimeout(r, delayMs * attempt)); // progressive backoff
    }
  }

  throw lastError;
}

