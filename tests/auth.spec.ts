import { test, expect } from '@playwright/test';

function uniqueUser() {
    const id = Date.now();
    return {
        username: `user${id}`,
        email: `user${id}@example.com`,
        password: 'Password123!',
    };
}

test('user can log in', async ({ page }) => {
    const user = uniqueUser();

    await page.goto('/register');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Email').fill(user.email);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();

    await expect(page.getByRole('link', { name: user.username })).toBeVisible();
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('button', { name: /logout/i }).click();

    await page.goto('/login');
    await page.getByPlaceholder('Email').fill(user.email);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    await expect(page.getByRole('link', { name: user.username })).toBeVisible();
});

test('login fails with wrong password', async ({ page }) => {
    await page.goto('/login');
    await page.getByPlaceholder('Email').fill('nobody@example.com');
    await page.getByPlaceholder('Password').fill('wrong-password');
    await page.getByRole('button', { name: 'Sign in' }).click();
    await expect(page.locator('.error-messages')).toBeVisible();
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
