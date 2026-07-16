import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class ChatPage extends BasePage {
  readonly path = '/c/new';

  readonly chatNav: Locator;
  readonly createNav: Locator;
  readonly chatInput: Locator;
  readonly sendButton: Locator;
  readonly clearButton: Locator;

  constructor(page: Page) {
    super(page);
    this.chatNav = page.getByRole('button', { name: 'AI 对话' });
    this.createNav = page.getByRole('button', { name: 'AI 创作' });
    this.chatInput = page.getByRole('textbox', { name: '消息输入' });
    this.sendButton = page.getByRole('button', { name: '发送' }).or(page.getByRole('button', { name: '提交' }));
    this.clearButton = page.getByRole('button', { name: '清空' });
  }

  async openChat() {
    await this.chatNav.click();
  }

  async openCreate() {
    await this.createNav.click();
  }

  async sendMessage(message: string) {
    await this.chatInput.fill(message);
    await this.sendButton.click();
  }

  async clearConversations() {
    await this.clearButton.click();
  }
}
