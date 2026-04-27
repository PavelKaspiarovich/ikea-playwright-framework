const BasePage = require('./BasePage');

class JobResultsPage extends BasePage {

    constructor(page) {
        super(page);

        this.resultsHeader = page.locator('#search-results h1');

        this.firstJobLink =
            page.locator('#search-results-list li a.job-list__anchor').first();

        this.firstJobTitle =
            page.locator('#search-results-list li .job-list__title').first();

        this.acceptCookiesBtn = page.locator('#system-ialert-button');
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

    async waitForResultsLoaded() {
        await this.acceptCookiesIfVisible();

        await this.resultsHeader.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.page.waitForTimeout(1000);
    }

    async hasNoResults() {
        await this.waitForResultsLoaded();

        const text = await this.getText(this.resultsHeader);

        return text.includes('0 results');
    }

    async openFirstJob() {
        await this.waitForResultsLoaded();

        await this.firstJobLink.waitFor({
            state: 'visible',
            timeout: 15000
        });

        await this.firstJobLink.click({ force: true });
    }

    async getFirstJobTitle() {
        await this.waitForResultsLoaded();

        return await this.getText(this.firstJobTitle);
    }
}

module.exports = JobResultsPage;