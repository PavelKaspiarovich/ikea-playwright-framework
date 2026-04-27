const BasePage = require('./BasePage');

class JobDetailsPage extends BasePage {

    constructor(page) {
        super(page);

        this.jobTitle = page.getByRole('heading', { level: 1 });

        this.saveBtn =
            page.locator('button.js-save-job-btn').first();

        this.savedJobsBtn =
            page.locator('button.saved-jobs-dropdown__button');

        this.savedJobTitle =
            page.locator('.saved-jobs-dropdown__jobtitle');

        this.acceptCookiesBtn =
            page.locator('#system-ialert-button');
    }

    async acceptCookiesIfVisible() {
        const visible = await this.acceptCookiesBtn
            .isVisible()
            .catch(() => false);

        if (visible) {
            await this.acceptCookiesBtn.click({ force: true });

            await this.acceptCookiesBtn.waitFor({
                state: 'hidden',
                timeout: 5000
            }).catch(() => {});
        }
    }

    async waitForDetailsLoaded() {
        await this.acceptCookiesIfVisible();

        await this.jobTitle.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.page.waitForTimeout(1000);
    }

    async getJobTitle() {
        await this.waitForDetailsLoaded();

        return await this.getText(this.jobTitle);
    }

    async clickSave() {
        await this.waitForDetailsLoaded();

        await this.saveBtn.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.saveBtn.scrollIntoViewIfNeeded();

        await this.saveBtn.click({ force: true });

        await this.page.waitForTimeout(1500);
    }

    async getSavedJobsText() {
        await this.savedJobsBtn.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.getText(this.savedJobsBtn);
    }

    async openSavedJobs() {
        await this.savedJobsBtn.click({ force: true });
    }

    async getSavedJobTitle() {
        await this.savedJobTitle.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.getText(this.savedJobTitle);
    }
}

module.exports = JobDetailsPage;