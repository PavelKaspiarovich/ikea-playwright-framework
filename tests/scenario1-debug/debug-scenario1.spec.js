const { test } = require('@playwright/test');

test('Debug Scenario1', async ({ page }) => {

    await page.goto('https://www.ikea.com/');

    // home popup
    await page.getByRole('button', { name: /accept/i }).click().catch(() => {});

    // Jobs tab
    await page.getByRole('link', { name: /jobs/i }).click();

    // careers page
    await page.getByRole('link', { name: /explore available jobs/i }).click();

    await page.waitForLoadState('networkidle').catch(() => {});

    // WAIT popup chance
    await page.waitForTimeout(2000);

    // jobs popup
    const popup = page.locator('#system-ialert-button');

    const visible = await popup.isVisible().catch(() => false);

    if (visible) {
        await popup.click({ force: true });
        await page.waitForTimeout(1000);
    }

    // now fill search
    await page.getByRole('searchbox', { name: 'Keyword Search' })
    .last()
    .fill('Manager');

    await page.pause();
});