import { Page, Locator, expect } from '@playwright/test';
import { User } from '../helpers/testData';

export class RegisterPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.getByPlaceholder('Username');
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.submitButton = page.getByRole('button', { name: 'Sign up' });
  }

  async goto() {
    await this.page.goto('/register');
  }

  async register(user: User) {
    await this.goto();
    await this.usernameInput.fill(user.username);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.submitButton.click();

    // Wait until we can see we're logged in
    await expect(
      this.page.getByRole('link', { name: user.username })
    ).toBeVisible();
  }
}