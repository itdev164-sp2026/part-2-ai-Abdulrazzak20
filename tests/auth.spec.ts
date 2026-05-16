import { test, expect } from '@playwright/test';

const testUserEmail = process.env.TEST_USER_EMAIL;
const testUserPassword = process.env.TEST_USER_PASSWORD;
const loginRequiredMessage = 'TEST_USER_EMAIL and TEST_USER_PASSWORD are required for login tests.';

test.describe('Authentication flow', () => {
  test('LOGIN PAGE VISIBLE: shows the email field, password field, and Sign In button on /login', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByLabel('Email')).toBeVisible();
    await expect(page.getByLabel('Password')).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in/i })).toBeVisible();
  });

  test('REDIRECT AFTER LOGIN: successful login redirects to the dashboard or projects page', async ({ page }) => {
    test.skip(!testUserEmail || !testUserPassword, loginRequiredMessage);

    await page.goto('/login');

    await page.getByLabel('Email').fill(testUserEmail as string);
    await page.getByLabel('Password').fill(testUserPassword as string);
    await page.getByRole('button', { name: /sign in/i }).click();

    await page.waitForURL(/\/(projects)?$/);
    await expect(page).toHaveURL(/\/(projects)?$/);
  });

  test('SIDEBAR NAVIGATION: shows Overview, Projects, and Settings links after login', async ({ page }) => {
    test.skip(!testUserEmail || !testUserPassword, loginRequiredMessage);

    await page.goto('/login');

    await page.getByLabel('Email').fill(testUserEmail as string);
    await page.getByLabel('Password').fill(testUserPassword as string);
    await page.getByRole('button', { name: /sign in/i }).click();

    await page.waitForURL(/\/(projects)?$/);

    await expect(page.getByRole('link', { name: 'Overview' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Projects' }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'Settings' }).first()).toBeVisible();
  });
});
