// spec: tests/dashboard-comprehensive.plan.md
// seed: tests/auth.setup.js

import { test, expect, Page } from '@playwright/test';
import { waitForLoadingToFinish } from './utils';
import { TEST_URL} from './utils';

test.describe('Dashboard Basic Functionality', () => {
  test('Dashboard Page Load Validation', async ({ page }) => {
    await page.goto(TEST_URL);
    await waitForLoadingToFinish(page);
    // Navigate to the dashboard page
    await page.getByRole('link').filter({ hasText: 'Dashboard' }).click();

    // Verify dashboard title is visible
    await expect(page.getByRole('heading', { name: 'Art Sentry Dashboard' })).toBeVisible();

    // Verify group selection dropdown shows 'All Groups'
    await expect(page.getByText('All Groups')).toBeVisible();

    // Verify total camera count displays correctly
    await expect(page.getByText('Total Camera:')).toBeVisible();

    // Verify refresh rate selector shows '5 Minutes'
    await expect(page.getByText('5 Minutes')).toBeVisible();

    // Verify time period selector shows default range
    await expect(page.getByText('This Month')).toBeVisible();

    // Verify Export button is present and clickable
    await expect(page.getByRole('button', { name: 'Export' })).toBeVisible();

    // Verify Unacknowledged Alarms by Priority section is visible
    await expect(page.getByText('Unacknowledged Alarms by Priority - Last 30 Days')).toBeVisible();

    // Verify Alarm by Priority chart is displayed
    await expect(page.getByText('Alarm by Priority')).toBeVisible();

    // Verify Hot Objects widget is present
    await expect(page.getByText('Hot Objects')).toBeVisible();

    // Verify Alarm by Reason chart is visible
    await expect(page.getByText('Alarm by Reason')).toBeVisible();

    // Verify Touch Alarms by Object section exists
    await expect(page.getByText('Touch Alarms by Object')).toBeVisible();

    // Verify Response by Priority table is shown
    await expect(page.getByText('Response by')).toBeVisible();

    // Verify Alarm by Group section is displayed
    await expect(page.getByText('Alarm by Group')).toBeVisible();

    // Verify Acknowledgments by Person table is present
    await expect(page.getByText('Acknowledgments by Person')).toBeVisible();
  });
});