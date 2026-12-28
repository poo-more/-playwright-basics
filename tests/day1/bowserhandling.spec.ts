import { test, expect } from '@playwright/test';

test('Navigating to way2automation', async ({ page }) => {
  await page.goto('https://www.way2automation.com');

  // Web-first assertions: retry until the title matches (default 5s timeout)
  await expect(page).toHaveTitle('Automation Testing Training — Selenium, Playwright & AI | Way2Automation'); // exact match
  await expect(page).toHaveTitle(/Way2Automation/);                                                          // regex / partial match

  // Read the title only after the assertion has confirmed the page is ready
  const pageTitle = await page.title();
  console.log('Page Title:', pageTitle);
});

test('Navigating to Amazon.com and validating the Title', async ({ page }) => {
  await page.goto('https://www.amazon.com');

  // Amazon first serves a blank interstitial page (HTTP 202), then reloads the real one.
  // toHaveURL / toHaveTitle keep retrying, so they wait for the real page.
  await expect(page).toHaveURL('https://www.amazon.com/');
  await expect(page).toHaveTitle(/Amazon\.com/);

  console.log('Page URL:', page.url());
  console.log('Page Title:', await page.title());
});
