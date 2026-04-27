const { test, expect } = require('@playwright/test');

test('Debug results page flow', async ({ page }) => {

    // Open jobs page
    await page.goto('https://jobs.ikea.com/en');

    // Cookie popup
    const popup = page.locator('#system-ialert');
    const acceptBtn = page.locator('#system-ialert-button');

    if (await popup.isVisible().catch(() => false)) {
        await expect(popup).toBeVisible();
        await expect(acceptBtn).toBeVisible();

        await acceptBtn.click({ force: true });

        await expect(popup).toBeHidden();
    }

    // Fill search field
    await page.getByRole('searchbox', { name: 'Keyword Search' }).fill('Manager');

    // Search button
    const searchBtn = page.locator('button.button--blue', { hasText: 'Search jobs' });

    await expect(searchBtn).toBeVisible({ timeout: 10000 });
    await expect(searchBtn).toBeEnabled();

    await searchBtn.scrollIntoViewIfNeeded();

    // small wait for JS listeners / animations
    await page.waitForTimeout(1000);

    // click reliably
    await searchBtn.click({ force: true });

    // wait for redirect / page load
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('networkidle');

    // verify results page loaded
    await expect(page.locator('#search-results')).toBeVisible({ timeout: 15000 });

    // visual pause
    await page.waitForTimeout(3000);

});