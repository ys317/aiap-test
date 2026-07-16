import { expect, Locator, Page } from '@playwright/test';

export async function expectWorkingAreaReady(page: Page) {
  await expect(page.getByTestId('nav')).toBeVisible();
  await expect(page.getByRole('button', { name: '关闭侧边栏' })).toBeVisible();
  await expect(page.getByRole('combobox', { name: '账户设置' })).toBeVisible();
}

export async function expectChatInputReady(chatInput: Locator) {
  await expect(chatInput).toBeVisible();
  await expect(chatInput).toHaveAttribute('data-testid', 'text-input');
  await expect(chatInput).toHaveAttribute('placeholder', /以提问探索边界，以创造定义未来/);
}

export async function expectLoginWorkspace(page: Page) {
  await expect(page).toHaveURL(/\/c\/new$/);
  await expectWorkingAreaReady(page);
}

export async function expectImageGenerationPage(page: Page) {
  await expect(page).toHaveURL(/\/image-generation$/);
  await expect(page.getByRole('heading', { name: 'AI 创作' })).toBeVisible();
  await expect(page.getByRole('button', { name: '图像生成' })).toBeVisible();
  await expect(page.getByRole('button', { name: '图像编辑' })).toBeVisible();
  await expect(page.getByRole('button', { name: '视频生成' })).toBeVisible();
  await expect(page.getByRole('button', { name: '音频生成' })).toBeVisible();
  await expect(page.getByRole('textbox', { name: '输入提示词，尝试用更详细的描述...' })).toBeVisible();
}
