import { test, expect } from '@playwright/test';
import { uniqueUser } from '../helpers/testData';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';



test('user can log in', async ({ page }) => {
    const user = uniqueUser();
    const registerPage = new RegisterPage(page);

    await registerPage.register(user);
    await expect(page.getByRole('link', { name: user.username })).toBeVisible();

    await expect(page.getByRole('link', { name: user.username })).toBeVisible();
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('button', { name: /logout/i }).click();

    const loginPage = new LoginPage(page);
    await loginPage.login(user.email, user.password);

    await expect(page.getByRole('link', { name: user.username })).toBeVisible();
});

test('login fails with wrong password', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.login('nobody@example.com', 'wrong-password');

  await expect(loginPage.errorMessage).toBeVisible();
  await expect(page).toHaveURL(/login/);
});

test('user can log out', async ({ page }) => {
    const user = uniqueUser();

    await page.goto('/register');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Email').fill(user.email);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('link', { name: user.username })).toBeVisible();

    await page.getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('button', { name: /logout/i }).click();

    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('link', { name: user.username })).not.toBeVisible();
});