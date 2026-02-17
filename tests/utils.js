import { test, expect, Page } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';


dotenv.config({ path: path.resolve(__dirname, "../.env") });

//Loading spinner wait for it to disapear before navigating
export async function waitForLoadingToFinish(page) {
  const loading = page.locator('.loading.loading-list').first();

    // Wait until it’s gone (either hidden or removed)
    await expect(loading).toBeHidden();
}

export const TEST_URL = process.env.TEST_BASE_URL || " ";