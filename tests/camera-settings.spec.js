const { test, expect } = require('@playwright/test');
import { TEST_URL, waitForLoadingToFinish } from './utils';


test('Camera settings UI and features', async ({ page }) => {
	await page.goto(TEST_URL);
	await waitForLoadingToFinish(page);

	// Click Settings menuitem (gear icon or menu)
	await page.getByRole('menuitem').filter({ hasText: /settings/i }).first().click();

	// Click Camera link/menuitem inside settings
	await page.getByRole('link', { name: /camera/i }).first().click();

	// Ensure cameras list is visible
	const cameraList = page.locator('.camera-table');
	await expect(cameraList).toBeVisible();

	// Find all camera rows
	const cameraRows = cameraList.locator('tr');
	const cameraCount = await cameraRows.count();
	expect(cameraCount).toBeGreaterThan(0);

	// Ensure images of the cameras view are shown as thumbnails
	const thumbnails = cameraRows.locator('img');
	expect(await thumbnails.count()).toBeGreaterThan(0);
	await expect(thumbnails.first()).toBeVisible();

	// Hover over camera image
	await thumbnails.first().hover();

	// Ensure that a larger video port is displayed (modal, popover, or enlarged preview)
	const enlarged = page.locator('.popup-thumbnail');
	await expect(enlarged.first()).toBeVisible();
});
