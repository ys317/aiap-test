import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export async function loginAndWaitForWorkspace(page: Page, loginPage: LoginPage, username: string, password: string) {
  await loginPage.goto();
  await loginPage.expectVisible(loginPage.usernameInput);
  await loginPage.expectVisible(loginPage.passwordInput);
  await loginPage.expectVisible(loginPage.loginButton);
  await loginPage.login(username, password);
  await page.waitForURL(/\/c\/new$/);
}
