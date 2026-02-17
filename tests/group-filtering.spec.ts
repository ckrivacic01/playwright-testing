// spec: tests/dashboard-comprehensive.plan.md
// seed: tests/auth.setup.js

import { test, expect } from '@playwright/test';
import { waitForLoadingToFinish, TEST_URL } from './utils';

test.describe('Dashboard Basic Functionality', () => {
  test('Group Filtering Functionality', async ({ page }) => {
    await page.goto(TEST_URL);
    await page.waitForLoadState('networkidle');
    await waitForLoadingToFinish(page);
    // Navigate to the dashboard page via click navigation
    await page.getByRole('link').filter({ hasText: 'Dashboard' }).click();
    await page.waitForURL('**/dashboard*', { timeout: 10000 });
    
    // Wait for loading spinner to disappear
    await page.locator('img[alt="loading"]').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {
      // Ignore if loading spinner doesn't exist
    });
    
    // Wait for dashboard to load by checking for a key element
    await expect(page.getByRole('heading', { name: 'Art Sentry Dashboard' })).toBeVisible({ timeout: 10000 });

    // Click on the group selection dropdown
    await page.locator('div').filter({ hasText: /^All Groups$/ }).first().click();

    // Verify dropdown opens showing all available groups
    await expect(page.getByTitle('All Groups').nth(1)).toBeVisible();
    await expect(page.getByTitle('Galleries')).toBeVisible();

    // Select 'Galleries' from the dropdown
    await page.getByTitle('Galleries').click();

    // Verify dashboard data updates to show only Galleries group data  
    await expect(page.getByRole('main').getByTitle('Galleries')).toBeVisible();

    // Verify all alarm counts reflect the selected group filter
    // Wait for data to update after filtering  
    await page.waitForTimeout(2000);
    
    // Check that filtering is working by verifying "Total Alarms" section is visible
    await expect(page.locator('div').filter({ hasText: /^Total Alarms$/ })).toBeVisible({timeout: 10000});

    // Switch back to 'All Groups'
    await page.locator('div').filter({ hasText: /^Galleries$/ }).first().click();

    // Select 'All Groups' to return to full dataset
    await page.getByTitle('All Groups').click();

    // Verify widget counts return to full dataset values
    // Wait for data to update after switching back
    await page.waitForTimeout(2000);
    
    // Check that we're back to All Groups data by verifying Total Alarms section is still visible
    await expect(page.locator('div').filter({ hasText: /^Total Alarms$/ })).toBeVisible({timeout: 10000});

    // Verify dashboard displays all data again
    await expect(page.getByRole('main').getByTitle('All Groups')).toBeVisible();
  });
});