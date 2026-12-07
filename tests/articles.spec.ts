import { test, expect, Page } from '@playwright/test';
import { uniqueUser, uniqueArticle } from '../helpers/testData';
import { RegisterPage } from '../pages/RegisterPage';
import { EditorPage } from '../pages/EditorPage';
import { ArticlePage } from '../pages/ArticlePage';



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

  await new RegisterPage(page).register(user);
  await new EditorPage(page).publish(article);

  const articlePage = new ArticlePage(page);
  await expect(articlePage.heading(article.title)).toBeVisible();
  await expect(articlePage.body(article.body)).toBeVisible();
});

test('home page shows a list of articles', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: 'Global Feed' }).click();
await expect(page.getByText('Read more...').first()).toBeVisible();
});