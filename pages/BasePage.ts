import { Page } from '@playwright/test';

/**
 * 所有 Page Object 的基类，封装公共行为。
 * 各页面类继承它并声明自己的定位器与操作方法。
 */
export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /** 页面路径（相对 baseURL），子类必须实现 */
  abstract readonly path: string;

  async goto() {
    await this.page.goto(this.path);
  }
}
