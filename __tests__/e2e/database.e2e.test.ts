import { test, expect } from '@playwright/test';
test.describe('End-to-End Tests', () => {
  test('User can sign up and log in', async ({ page }) => {
    await page.goto('/signup');
    await page.fill('input[name=email]', 'e2e@example.com');
    await page.fill('input[name=password]', 'securePassword123');
    await page.click('button[type=submit]');

    await expect(page).toHaveURL('/dashboard');
    expect(await page.textContent('h1')).toContain('Welcome');
  });

  test('User can upload and view a document', async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name=email]', 'e2e@example.com');
    await page.fill('input[name=password]', 'securePassword123');
    await page.click('button[type=submit]');

    await page.goto('/documents/upload');
    const fileInput = await page.$('input[type=file]');
    await fileInput.setInputFiles('path/to/test-document.pdf');

    await page.click('button[type=submit]');
    await expect(page).toHaveURL('/documents');
    await expect(page).toHaveText('test-document.pdf');
  });
});