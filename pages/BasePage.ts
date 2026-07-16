import { expect, Locator, Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  abstract readonly path: string;

  async goto() {
    await this.page.goto(this.path, { waitUntil: 'domcontentloaded', timeout: 90000 });
    await this.page.waitForLoadState('domcontentloaded', { timeout: 90000 });
  }

  async waitForURL(expected: RegExp | string) {
    await expect(this.page).toHaveURL(expected);
  }

  async fill(locator: Locator, value: string) {
    await locator.fill(value);
  }

  async click(locator: Locator) {
    await locator.click();
  }

  async expectVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }
}
