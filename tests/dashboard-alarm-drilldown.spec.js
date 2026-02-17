const { test, expect } = require("@playwright/test");
import { TEST_URL } from "./utils";

test("Dashboard alarm listing drilldown shows correct event count", async ({
  page,
}) => {
  // Login
  //   await login(page);
  await page.goto(
    TEST_URL,
  );
  await page.waitForLoadState();
  // Navigate to dashboard (assuming it's the default landing page after login)
  await page.getByRole("link").filter({ hasText: "Dashboard" }).click();
  await page.waitForLoadState();
  // Wait for alarm panel to load
  await expect(page.getByRole("heading", { name: /Dashboard/i })).toBeVisible();

  // Wait for the Unacknowledged Alarms by Priority section
  await expect(
    page.getByText("Unacknowledged Alarms by Priority - Last 30 Days"),
  ).toBeVisible();

  // Get the Urgent alarm count (number next to Urgent)
  // Get the Urgent alarm count (number in heading directly before Urgent)
  const urgentLabel = page.getByText("Urgent", { exact: true });
  const urgentCountLocator = urgentLabel.locator(
    'xpath=preceding-sibling::*[self::h4 or contains(@class, "heading")][1]',
  );
  const urgentCountText = await urgentCountLocator.textContent();
  const urgentCount = urgentCountText
    ? urgentCountText.replace(/[^\d,]/g, "")
    : "";

  // Get the Standard alarm count (number in heading directly before Standard)
  const standardLabel = page.getByText("Standard", { exact: true });
  const standardCountLocator = standardLabel.locator(
    'xpath=preceding-sibling::*[self::h4 or contains(@class, "heading")][1]',
  );
  const standardCountText = await standardCountLocator.textContent();
  const standardCount = standardCountText
    ? standardCountText.replace(/[^\d,]/g, "")
    : "";

  // Click the Urgent count to go to the alarm listing page
  await urgentCountLocator.click();

  // Wait for the alarm listing page to load and extract the total events
  const urgentTotalText = await page
    .getByText(/Showing \d+ of (\d+) entries/)
    .textContent();
  const urgentTotalMatch =
    urgentTotalText && urgentTotalText.match(/Showing \d+ of (\d+) entries/);
  const urgentTotal = urgentTotalMatch ? urgentTotalMatch[1] : "";
  // Normalize by removing commas before comparing
  expect(urgentTotal.replace(/,/g, "")).toBe(urgentCount.replace(/,/g, ""));

  // Optionally, navigate back and click the Standard count, then repeat the check
  await page.goBack();
  await standardCountLocator.click();
  const standardTotalText = await page
    .getByText(/Showing \d+ of (\d+) entries/)
    .textContent();
  const standardTotalMatch =
    standardTotalText &&
    standardTotalText.match(/Showing \d+ of (\d+) entries/);
  const standardTotal = standardTotalMatch ? standardTotalMatch[1] : "";
  expect(standardTotal.replace(/,/g, "")).toBe(standardCount.replace(/,/g, ""));
});
