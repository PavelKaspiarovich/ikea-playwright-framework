const { test, expect } = require('@playwright/test');

test('Debug jobs.ikea.com cookie popup', async ({ page }) => {

    await page.goto('https://jobs.ikea.com/en');

    const popup = page.locator('#system-ialert');
    const acceptBtn = page.locator('#system-ialert-button');

    // Check popup appeared
    await expect(popup).toBeVisible();

    // Check Accept button appeared
    await expect(acceptBtn).toBeVisible();

    // Click Accept
    await acceptBtn.click({ force: true });

    // Check popup disappeared
    await expect(popup).toBeHidden();

});