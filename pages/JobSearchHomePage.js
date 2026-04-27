const BasePage = require('./BasePage');

class JobSearchHomePage extends BasePage {

    constructor(page) {
        super(page);

        this.searchInput = page.getByRole('searchbox', { name: 'Keyword Search' });
        this.searchJobsBtn = page.locator('button.button--blue', { hasText: 'Search jobs' });
        this.resultsBlock = page.locator('#search-results');

        // cookie popup on jobs site
        this.acceptCookiesBtn = page.locator('#system-ialert-button');
    }

    async searchJob(title) {
        await this.type(this.searchInput, title);
    }

    async clickSearchJobs() {
        await this.click(this.searchJobsBtn);
        await this.page.waitForLoadState('networkidle').catch(() => {});
    }

    async acceptCookiesIfVisible() {
        const visible = await this.acceptCookiesBtn.isVisible().catch(() => false);

        if (visible) {
            await this.acceptCookiesBtn.click({ force: true });
            await this.acceptCookiesBtn.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        }
    }

}

module.exports = JobSearchHomePage;