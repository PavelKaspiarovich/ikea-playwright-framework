const BasePage = require('./BasePage');

class JobResultsPage extends BasePage {

    constructor(page) {
        super(page);

        this.resultsHeader = page.locator('#search-results h1');

        // first real clickable job link
        this.firstJobLink = page.locator('#search-results-list li a.job-list__anchor').first();

        this.firstJobTitle = page.locator('#search-results-list li .job-list__title').first();

        // cookie popup on jobs.ikea.com
        this.acceptCookiesBtn = page.locator('#system-ialert-button');
    }

    async hasNoResults() {
        const text = await this.getText(this.resultsHeader);
        return text.includes('0 results');
    }

    async acceptCookiesIfVisible() {
        if (await this.acceptCookiesBtn.isVisible().catch(() => false)) {
            await this.acceptCookiesBtn.click({ force: true });
            await this.acceptCookiesBtn.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        }
    }

    async openFirstJob() {
        await this.acceptCookiesIfVisible();
        await this.click(this.firstJobLink);
    }

    async getFirstJobTitle() {
        return await this.getText(this.firstJobTitle);
    }

}

module.exports = JobResultsPage;