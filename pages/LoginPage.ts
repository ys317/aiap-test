import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly path = '/login';

  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByLabel(/邮箱|用户名|账号/i).or(page.getByPlaceholder(/邮箱|用户名|账号/i));
    this.passwordInput = page.getByLabel(/密码/i).or(page.getByPlaceholder(/密码/i));
    this.loginButton = page.getByTestId('login-button');
  }

  async login(username: string, password: string) {
    await this.usernameInput.waitFor({ state: 'visible', timeout: 90000 });
    await this.passwordInput.waitFor({ state: 'visible', timeout: 90000 });
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    await this.loginButton.waitFor({ state: 'visible', timeout: 90000 });
    await this.click(this.loginButton);
  }
}
