import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('about:blank');
  await page.goto('https://www.saucedemo.com/');
  await page.locator('div').filter({ hasText: 'Accepted usernames are:' }).nth(4).click({
    modifiers: ['ControlOrMeta']
  });
});