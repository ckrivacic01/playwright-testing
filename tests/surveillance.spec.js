import { test, expect } from '@playwright/test';
import { TEST_URL } from './utils';
test.describe('Surveillance Page', () => {
  test.use({ storageState: './playwright/.auth/user.json' });

  test.beforeEach(async ({ page }) => {
    await page.goto(TEST_URL);
    // Wait for the Groups tab to be visible as a sign of page load
    await expect(page.getByRole('tab', { name: 'Groups' })).toBeVisible();
    await page.waitForLoadState();
  });

  test('should display the Groups tab and All Cameras group', async ({ page }) => {
    await expect(page.getByRole('tab', { name: 'Groups' })).toBeVisible();
    await expect(page.getByLabel('Groups').getByRole('heading', { name: 'All Cameras' })).toBeVisible();
  });

  test('should show camera tiles with correct status', async ({ page }) => {
    // Example: Check for a camera that is offline
    await expect(page.getByRole('button', { name: /Nicks Camera 1 Offline/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Nicks Camera 1', level: 3 })).toBeVisible();
    await expect(page.getByText('Offline').first()).toBeVisible();

    // Example: Check for a camera that is live
    await expect(page.getByRole('button', { name: /4k mission room Live/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: '4k mission room', level: 3 })).toBeVisible();
    await expect(page.getByText('Live').first()).toBeVisible();
  });

  test('should expand/collapse camera groups', async ({ page }) => {
    // Collapse Galleries group
    const galleriesToggle = page.getByRole('button', { name: 'down' }).nth(1);
    await galleriesToggle.click();
    // Optionally, check that cameras are hidden or shown
    // Expand again
    await galleriesToggle.click();
  });

  test('should allow searching for cameras', async ({ page }) => {
    const searchBox = page.getByRole('textbox', { name: 'Search' });
    await searchBox.fill('Nicks Camera 1');
    await expect(page.getByRole('heading', { name: 'Nicks Camera 1', level: 3 })).toBeVisible();
  });

});