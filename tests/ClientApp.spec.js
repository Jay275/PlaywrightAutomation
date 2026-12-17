require('dotenv').config();

const { test, expect } = require('@playwright/test');

const email = process.env.CLIENT_APP_EMAIL;
const password = process.env.CLIENT_APP_PASSWORD;

if (!email || !password) {
  throw new Error('Set CLIENT_APP_EMAIL and CLIENT_APP_PASSWORD in your .env file');
}

test('Browser test', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/client/#/auth/login');
  await page.locator('#userEmail').fill(email);
  await page.locator('#userPassword').fill(password);
  await page.locator("[value='Login']").click();
  //await page.waitForLoadState('networkidle');
  await page.locator(".card-body b").first().waitFor();
  const titles = await page.locator('.card-body b').allTextContents();
  console.log(titles);
});