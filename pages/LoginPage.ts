import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/login'; // TODO: 按实际路由调整

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    // TODO: 按实际页面调整定位器，优先使用 getByRole / getByTestId
    this.usernameInput = page.getByRole('textbox', { name: '用户名' });
    this.passwordInput = page.getByRole('textbox', { name: '密码' });
    this.loginButton = page.getByRole('button', { name: '登录' });
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
