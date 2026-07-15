import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly path = '/'; // TODO: 按实际路由调整

  constructor(page: Page) {
    super(page);
  }

  // TODO: 补充首页的定位器与操作方法
}
