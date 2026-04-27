const { test } = require('@playwright/test');

test('Debug Scenario2 submit', async ({ page }) => {

    await page.goto('https://www.ikea.com/');

    // home popup
    await page.getByRole('button', { name: /accept/i }).click().catch(() => {});

    await page.getByRole('link', { name: /jobs/i }).click();

    await page.getByRole('link', { name: /explore available jobs/i }).click();

    await page.waitForLoadState('networkidle').catch(() => {});

    // jobs popup (stable version)
    const popupBtn = page.locator('#system-ialert-button');

    const visible = await popupBtn
        .isVisible({ timeout: 5000 })
        .catch(() => false);

    if (visible) {
        await popupBtn.click({ force: true });
        await page.waitForTimeout(1000);
    }

    // scroll to form
    await page.locator('text=Get job alerts').scrollIntoViewIfNeeded();

    // fill form
    await page.locator('input[name="EmailAddress"]')
        .fill(`test${Date.now()}@mail.com`);

    // category
    await page.locator('select[name="Category"]')
        .selectOption({ index: 1 });

    // location
    await page.locator('input[name="Location"]')
        .fill('Lithuania');

    // pause here
    await page.pause();
});