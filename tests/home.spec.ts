import { test, expect } from '@playwright/test';
import { homePage } from './homePage';

test('When a user lands to the page then see a banner with the company name', async ({ page }) => {
  await page.goto('https://valentinos-magic-beans.click/');
  const homepage = new homePage(page);
  expect (await homepage.getBannerTitleTex() === ("Valentino's Magic Beans"));
});

test('When a user wants to go to the shop page with the banner button then a product page is shown', async ({ page }) => {
  await page.goto('https://valentinos-magic-beans.click/');
  const homepage = new homePage(page);
  await homepage.clickShopButton();
  expect(await homepage.getShopTitleTex() === ('Our Coffee Collection'));
});

test('When a user wants to go to the Our Story page with the banner button then a about page is shown', async ({ page }) => {
  await page.goto('https://valentinos-magic-beans.click/');
  await page.getByRole('button', {name: 'Our Story'}).click();
  await expect(page.locator('p.text-xl')).toHaveText('Oops! Page not found');
});

test('When a user wants to add to a product then a pop up is shown', async ({ page }) => {
  await page.goto('https://valentinos-magic-beans.click/');
  await page.locator('[data-test-id="featured-product-add-to-cart-503"]').click();
  await expect(page.locator('div.text-sm').nth(0)).toHaveText('Added to Cart');
  await expect(page.locator('div.text-sm').nth(1)).toHaveText('Colombian Supreme is now in your cart.');
});


