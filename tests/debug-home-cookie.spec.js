const { test, expect } = require('@playwright/test');

test('Debug HomePage cookie popup', async ({ page }) => {

    await page.goto('https://www.ikea.com/');

    const acceptBtn = page.locator('#onetrust-accept-btn-handler');

    await expect(acceptBtn).toBeVisible();

    await acceptBtn.click();

    await expect(acceptBtn).toBeHidden();

});