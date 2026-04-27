const BasePage = require('./BasePage');

class JobSearchHomePage extends BasePage {

    constructor(page) {
        super(page);

        // Scenario 1
        this.searchInput = page.getByRole('searchbox', { name: 'Keyword Search' }).last();
        this.searchJobsBtn = page.locator('button.button--blue', { hasText: 'Search jobs' });
        this.resultsBlock = page.locator('#search-results');

        // Cookie popup
        this.popup = page.locator('#system-ialert');
        this.acceptCookiesBtn = page.locator('#system-ialert-button');

        // Scenario 2
        this.emailInput = page.locator('input[name="EmailAddress"]');
        this.categorySelect = page.locator('select[name="Category"]');
        this.locationInput = page.locator('input[name="Location"]');
        this.addBtn = page.locator('button.keyword-add');
        this.signUpBtn = page.locator('button[type="submit"]');
        this.successMessage = page.locator('p.form-message');
    }

    // =========================
    // COMMON
    // =========================
async acceptCookiesIfVisible() {

    await this.page.waitForTimeout(500);

    const visible = await this.acceptCookiesBtn
        .isVisible()
        .catch(() => false);

    if (visible) {

        await this.acceptCookiesBtn.click({ force: true });

        await this.popup.waitFor({
            state: 'hidden',
            timeout: 7000
        }).catch(() => {});
    }
}

    // =========================
    // Scenario 1
    // =========================
    async searchJob(title) {
    await this.page.waitForTimeout(2000);

    await this.acceptCookiesIfVisible();

    await this.searchInput.waitFor({
        state: 'visible',
        timeout: 10000
    });

    await this.searchInput.fill(title);
}

async clickSearchJobs(title = 'Manager') {

    await this.acceptCookiesIfVisible();

    const value = await this.searchInput.inputValue();

    if (!value.trim()) {
        await this.searchInput.fill(title);
    }

    await this.searchJobsBtn.scrollIntoViewIfNeeded();

    await this.searchJobsBtn.click({ force: true });
}

    // =========================
    // Scenario 2
    // =========================
    async subscribeForJob(email, category, location) {

    // сначала скроллим к форме
        await this.emailInput.scrollIntoViewIfNeeded();

        // дать popup шанс появиться
        await this.page.waitForTimeout(2000);

        // закрыть popup ОДИН раз ДО заполнения
        await this.acceptCookiesIfVisible();

        // дальше форму больше не трогаем popup
        await this.type(this.emailInput, email);

        await this.categorySelect.selectOption({ label: category });

        await this.locationInput.fill(location);

        await this.addBtn.click();

        await this.signUpBtn.click();
    }
    async getSuccessMessage() {
        await this.successMessage.waitFor({
            state: 'visible',
            timeout: 10000
        });

        return await this.getText(this.successMessage);
    }
}

module.exports = JobSearchHomePage;