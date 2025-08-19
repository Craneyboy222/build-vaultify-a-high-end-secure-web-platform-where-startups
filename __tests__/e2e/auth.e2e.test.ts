import { test, expect } from '@playwright/test';

test.describe('Authentication Tests', () => {
  test('should sign up a new user with email', async ({ page }) => {
    await page.goto('/auth/signup');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should log in with existing user', async ({ page }) => {
    await page.goto('/auth/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should authenticate with Google OAuth', async ({ page }) => {
    await page.goto('/auth/login');
    await page.click('button[data-provider="google"]');
    // test OAuth flow here
    await expect(page).toHaveURL('/dashboard');
  });
});