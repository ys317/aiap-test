import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ChatPage } from '../pages/ChatPage';
import { CreatePage } from '../pages/CreatePage';

type Pages = {
  loginPage: LoginPage;
  homePage: HomePage;
  chatPage: ChatPage;
  createPage: CreatePage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  chatPage: async ({ page }, use) => {
    await use(new ChatPage(page));
  },
  createPage: async ({ page }, use) => {
    await use(new CreatePage(page));
  },
});

export { expect };
