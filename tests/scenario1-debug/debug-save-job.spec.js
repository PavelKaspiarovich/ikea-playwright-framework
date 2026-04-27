const { test, expect } = require('@playwright/test');

test('Debug Save Job', async ({ page }) => {

    // Open exact job page directly
    await page.goto('https://jobs.ikea.com/en/job/-/-/24107/94275150432');

    // Close popup if appears
    const popupBtn = page.locator('#system-ialert-button');

    if (await popupBtn.isVisible().catch(() => false)) {
        await popupBtn.click({ force: true });
    }

    // Save button
    const saveBtn = page.locator('button.js-save-job-btn:visible').first();

    await expect(saveBtn).toBeVisible();

    await page.waitForTimeout(3000);

    await saveBtn.click({ force: true });

    // Saved jobs counter
    const savedJobsBtn = page.locator('button.saved-jobs-dropdown__button');

    await page.waitForTimeout(3000);

    await expect(savedJobsBtn).toContainText('(1)');

});