import { Page, Locator, expect } from '@playwright/test';

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async safeClick(locator: Locator, options: { timeout?: number } = {}) {
    const { timeout = 10000 } = options;
    await locator.waitFor({ state: 'visible', timeout });
    await expect(locator).toBeEnabled({ timeout });
    await locator.click({ timeout });
  }

  protected async safeType(locator: Locator, text: string, options: { timeout?: number } = {}) {
    await this.safeClick(locator, options);
    await locator.fill(text, { timeout: options.timeout });
  }

  protected async waitAndExpectVisible(locator: Locator, timeout = 12000) {
    await expect(locator).toBeVisible({ timeout });
  }

  protected async screenshotOnError(block: () => Promise<void>, name: string) {
    try {
      await block();
    } catch (e) {
      await this.page.screenshot({ path: `screenshots/error-${name}-${Date.now()}.png`, fullPage: true });
      throw e;
    }
  }

  async waitForNetworkIdle(timeout = 15000) {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  protected async retryAction<T>(
    action: () => Promise<T>,
    maxRetries = 3,
    delayMs = 1200
  ): Promise<T> {
    let lastError: unknown;
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await action();
      } catch (err) {
        lastError = err;
        if (i === maxRetries - 1) throw err;
        await this.page.waitForTimeout(delayMs * (i + 1)); // progressive backoff
      }
    }
    throw lastError;
  }

  protected async waitForModalToClose(modal: Locator, timeout = 12000) {
    await expect(modal).not.toBeVisible({ timeout });
    await this.waitForNetworkIdle(timeout + 5000).catch(() => {});
  }
}