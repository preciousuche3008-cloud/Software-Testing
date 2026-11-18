import { test, expect, Page } from '@playwright/test';

function uniqueUser() {
    const id = Date.now();
    return {
        username: 'user${id}',
        email: 'user${id}@example.com',
        password: 'Password123!'
    };
}

function uniqueArticle() {
    const id = Date.now();
    return {
        title: `Test article ${id}`,
        description: 'A short description',
        body: 'This is the body of the article.',
        tags: 'Testing , playwright'
    };
}

async function registerUser(page: Page, user: ReturnType<typeof uniqueUser>) {
    await page.goto('/register');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Email').fill(user.email);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('link', { name: user.username })).toBeVisible();
}

test('logged-in user can create an article', async ({ page }) => {
    const user = uniqueUser();
    const article = uniqueArticle();

    await page.goto('/register');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Email').fill(user.email);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('link', { name: user.username })).toBeVisible();

    await page.goto('/editor');
    await page.getByPlaceholder('Article Title').fill(article.title);
    await page.getByPlaceholder("What's this article about?").fill(article.description);
    await page.getByPlaceholder('Write your article (in markdown)').fill(article.body);
    await page.getByPlaceholder('Enter tags').fill(article.tags);
    await page.getByRole('button', { name: 'Publish Article' }).click();

    await expect(page.getByRole('heading', { name: article.title })).toBeVisible();
    await expect(page.getByText(article.body)).toBeVisible();
    await expect(page.getByText(article.tags)).toBeVisible();
    await expect(page.getByRole('link', { name: user.username }).first()).toBeVisible();

    await page.goto('/');
    await page.getByRole('link', { name: 'Global Feed' }).click();
    await expect(page.getByText(article.title)).toBeVisible();
});

test('home page shows a list of articles', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Global Feed' }).click();
await expect(page.getByText('Read more...').first()).toBeVisible();
});