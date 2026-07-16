import { Page } from '@playwright/test';

export async function logStep(message: string) {
  console.log(`【步骤】${message}`);
}

export async function logPageState(page: Page, title: string) {
  const url = page.url();
  const pageTitle = await page.title().catch(() => '');
  console.log(`【页面状态】${title} | URL: ${url} | Title: ${pageTitle}`);
}

export async function logFailureSummary(page: Page, step: string, error: unknown) {
  const url = page.url();
  const pageTitle = await page.title().catch(() => '');
  const message = error instanceof Error ? error.message : String(error);
  console.error(`【失败摘要】步骤：${step}`);
  console.error(`【失败摘要】URL：${url}`);
  console.error(`【失败摘要】标题：${pageTitle}`);
  console.error(`【失败摘要】错误：${message}`);
}
