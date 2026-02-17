// spec: tests/dashboard-comprehensive.plan.md
// seed: tests/auth.setup.js

import { test, expect } from '@playwright/test';
import { TEST_URL } from './utils';

test.describe('Dashboard Basic Functionality', () => {
  test('Time Period Filtering', async ({ page }) => {
    await page.goto(TEST_URL);
    await page.waitForLoadState(); //Why is this needed? test fails without it
    // Navigate to the dashboard page
    await page.getByRole('link').filter({ hasText: 'Dashboard' }).click();

    // Click on the time period selector
    await page.locator('div').filter({ hasText: /^This Month: Feb 1, 2026 - Now$/ }).nth(1).click();

    // Verify dropdown displays time options
    await expect(page.getByRole('option', { name: 'This Hour' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Today' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'This Week' })).toBeVisible();
    await expect(page.getByRole('option', { name: 'Last Month' })).toBeVisible();

    // Select 'Today' time period
    await page.getByRole('option', { name: 'Today' }).click();

    // Verify dashboard updates to show only today's data
    await expect(page.getByText('Today: Feb 17, 2026 - Now')).toBeVisible();

    // Select 'This Week' time period
    await page.getByText('TodayToday: Feb 17, 2026 - Now').click();
    await page.getByRole('option', { name: 'This Week' }).click();

    // Verify data updates to show weekly view
    await expect(page.getByText('This Week: Feb 16, 2026 - Now')).toBeVisible();

    // Test 'Last Month' timeframe
    await page.getByText('This WeekThis Week: Feb 16,').click();
    await page.getByRole('option', { name: 'Last Month' }).click();

    // Verify historical data from previous month is displayed
    await expect(page.getByText('Last Month: Jan 1, 2026 - Jan 31, 2026')).toBeVisible();
  });
});