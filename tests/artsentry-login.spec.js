const { test, expect } = require('@playwright/test');
import { TEST_URL } from './utils';

test.describe('Artsentry login page', () => {
     // do not use the session storage state for this test
    test.use({ storageState: null });
    test('Artsentry login and surveillance view', async ({ page }) => {
   
        // 1. Navigate to the login page
        await page.goto(TEST_URL);

        // 2. Verify login page is shown (look for username/password fields)
        await expect(page.getByLabel('Username')).toBeVisible();
        await expect(page.getByLabel('Password')).toBeVisible();
        const username = process.env.TEST_USER;
        const password = process.env.TEST_PASSWORD;

        await page.getByLabel('Username').fill(username);
        await page.getByLabel('Password').fill(password);
        await page.getByRole('button', { name: 'Login' }).click();

        // 4. Verify the left tab panel contains 'Groups', 'Post', and 'Layout'
        await expect(page.getByRole('tab', { name: 'Groups' })).toBeVisible();
        await expect(page.getByRole('tab', { name: 'Post' })).toBeVisible();
        await expect(page.getByRole('tab', { name: 'Layout' })).toBeVisible();
    });
});

