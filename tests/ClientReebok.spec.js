const { test, expect } = require('@playwright/test');

test('Browser test', async ({ page }) => {
  await page.goto('https://www.reebokfitness.info/reebok-deck-video');
//   await page.locator("[value='Login']").click();
//   //await page.waitForLoadState('networkidle');
//   await page.locator(".card-body b").first().waitFor();
//   const titles = await page.locator('.card-body b').allTextContents();
//   console.log(titles);
await page.pause();
});