import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class CreatePage extends BasePage {
  readonly path = '/c/new';

  readonly createNav: Locator;

  constructor(page: Page) {
    super(page);
    this.createNav = page.getByRole('button', { name: 'AI 创作' });
  }

  async openCreate() {
    await this.createNav.click();
  }
}

