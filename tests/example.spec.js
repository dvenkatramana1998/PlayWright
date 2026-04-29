import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.qa-practice.com/');
  await expect(page).toHaveTitle(/Home Page | QA Practice/);
});

test('get started link', async ({ page }) => {
  await page.goto('https://www.qa-practice.com/');
  await page.getByRole('link', { name: 'Text input' }).click();
});




//https://www.qa-practice.com/
