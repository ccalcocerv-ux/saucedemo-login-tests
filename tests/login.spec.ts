import { test, expect, Page } from '@playwright/test';
test.describe.configure({ timeout: 120_000 });

async function login(page: Page, user: string, password: string) {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill(user);
  await page.locator('[data-test="password"]').fill(password);
  await page.locator('[data-test="login-button"]').click();
}

test('standard_user logs in', async ({ page }) => {
  await login(page, 'standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);
});

test('locked_out_user is refused', async ({ page }) => {
  await login(page, 'locked_out_user', 'secret_sauce');
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Sorry, this user has been locked out.');
});

test('wrong password is refused', async ({ page }) => {
  await login(page, 'standard_user', 'wrong_password');
  await expect(page.locator('[data-test="error"]'))
    .toHaveText('Epic sadface: Username and password do not match any user in this service');
});