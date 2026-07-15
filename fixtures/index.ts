import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';

/**
 * 自定义 fixture：测试用例中直接注入 Page Object，
 * 不需要在每个用例里 new。
 *
 * 用法：
 *   import { test, expect } from '../../fixtures';
 *   test('登录成功', async ({ loginPage }) => { ... });
 */
type Pages = {
  loginPage: LoginPage;
  homePage: HomePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
});

export { expect } from '@playwright/test';
