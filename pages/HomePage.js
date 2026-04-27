const BasePage = require('./BasePage');

class HomePage extends BasePage {

    constructor(page) {
        super(page);

        this.jobsTab = page.getByRole('link', { name: /jobs/i });
        this.acceptCookiesBtn = page.locator('#onetrust-accept-btn-handler');
    }

    async openHomePage() {
        await this.open('https://www.ikea.com/');
    }

    async acceptCookies() {
        if (await this.acceptCookiesBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await this.click(this.acceptCookiesBtn);
        }
    }

    async clickJobsTab() {
        await this.click(this.jobsTab);
    }
}

module.exports = HomePage;