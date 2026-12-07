import { Page, Locator } from '@playwright/test';

export class ArticlePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  heading(title: string): Locator {
    return this.page.getByRole('heading', { name: title });
  }

  body(text: string): Locator {
    return this.page.getByText(text);
  }
}