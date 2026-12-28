import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('search on Google', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Accept cookies if the consent dialog appears (optional, depending on region).
  const acceptButton = page.getByRole('button', { name: 'Accept all' });

  // Type "way2automation" into the search box and press Enter.
  const searchBox = page.getByRole('combobox', { name: 'Ask Google' });
 // await page.locator('input[name="q"]').press('Enter');
console.log('Search box locator:', searchBox);
  // Wait for search results to load and verify the results contain "way2automation".
 // await expect(page.locator('h3')).toContainText('way2automation');
});