const { test } = require('@playwright/test');

test('Debug Search button', async ({ page }) => {

    await page.goto('https://www.ikea.com/');

    await page.getByRole('button', { name: /accept/i }).click().catch(() => {});

    await page.getByRole('link', { name: /jobs/i }).click();

    await page.getByRole('link', { name: /explore available jobs/i }).click();

    await page.waitForLoadState('networkidle').catch(() => {});

    await page.waitForTimeout(2000);

    const popup = page.locator('#system-ialert-button');

    if (await popup.isVisible().catch(() => false)) {
        await popup.click({ force: true });
        await page.waitForTimeout(1000);
    }

    const input = page.getByRole('searchbox', { name: 'Keyword Search' }).last();

    await input.fill('Manager');

    const btn = page.locator('button.button--blue', { hasText: 'Search jobs' });

    await btn.scrollIntoViewIfNeeded();

    await page.pause();
});