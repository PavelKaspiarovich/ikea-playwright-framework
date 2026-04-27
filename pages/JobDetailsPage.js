const BasePage = require('./BasePage');

class JobDetailsPage extends BasePage {

    constructor(page) {
        super(page);

        this.jobTitle = page.getByRole('heading', { level: 1 });

        this.saveBtn = page.locator('button.js-save-job-btn:visible').first();

        this.savedJobsBtn = page.locator('button.saved-jobs-dropdown__button');

        this.savedJobTitle = page.locator('.saved-jobs-dropdown__jobtitle');

        this.acceptCookiesBtn = page.locator('#system-ialert-button');
    }

    async getJobTitle() {
        await this.jobTitle.waitFor({ state: 'visible', timeout: 15000 });
        return await this.getText(this.jobTitle);
    }

    async clickSave() {
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.waitForLoadState('networkidle');

        await this.saveBtn.waitFor({ state: 'visible', timeout: 15000 });

        await this.saveBtn.scrollIntoViewIfNeeded();

        await this.page.waitForTimeout(1000);

        await this.saveBtn.click({ force: true });

        await this.page.waitForTimeout(2000);
    }

    async getSavedJobsText() {
        return await this.getText(this.savedJobsBtn);
    }

    async openSavedJobs() {
        await this.click(this.savedJobsBtn);
    }

    async getSavedJobTitle() {
        return await this.getText(this.savedJobTitle);
    }

    async acceptCookiesIfVisible() {
        const visible = await this.acceptCookiesBtn.isVisible().catch(() => false);

        if (visible) {
            await this.acceptCookiesBtn.click({ force: true });
            await this.acceptCookiesBtn.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        }
    }

}

module.exports = JobDetailsPage;