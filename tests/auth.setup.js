import { test as setup, expect } from "@playwright/test";
import path from "path";
import { TEST_URL } from "./utils";


const authFile = path.join(__dirname, "../playwright/.auth/user.json");

setup("authenticate", async ({ page }) => {
  // 1. Navigate to the login page
  await page.goto(TEST_URL);

  // 2. Verify login page is shown (look for username/password fields)
  await expect(page.getByLabel("Username")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  const username = process.env.TEST_USER;
  const password = process.env.TEST_PASSWORD;
  await page.getByLabel("Username").fill(username);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Login" }).click();

  // 4. Verify the left tab panel contains 'Groups', 'Post', and 'Layout'
  await expect(page.getByRole("tab", { name: "Groups" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Post" })).toBeVisible();
  await expect(page.getByRole("tab", { name: "Layout" })).toBeVisible();

  // End of authentication steps.

  await page.context().storageState({ path: authFile });
});
