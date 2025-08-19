import { test, expect } from '@playwright/test';

test.describe('User Management Tests', () => {
  test('should create a new document', async ({ page }) => {
    await page.goto('/dashboard');
    await page.click('button#new-document');
    await page.fill('input[name="title"]', 'New Document');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=New Document')).toBeVisible();
  });

  test('should share a document with a link', async ({ page }) => {
    await page.goto('/documents/1');
    await page.click('button#share');
    await page.fill('input[name="email"]', 'collaborator@example.com');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Shared successfully')).toBeVisible();
  });

  test('should assign role to a user', async ({ page }) => {
    await page.goto('/users');
    await page.click('text=Assign Role');
    await page.selectOption('select#role', 'Editor');
    await page.click('button[type="submit"]');
    await expect(page.locator('text=Role assigned')).toBeVisible();
  });
});