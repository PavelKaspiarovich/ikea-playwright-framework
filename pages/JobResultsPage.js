const BasePage = require("./BasePage");

class JobResultsPage extends BasePage {
  constructor(page) {
    super(page);

    this.resultsHeader = page.locator("#search-results h1");

    this.firstJobLink = page
      .locator("#search-results-list li a.job-list__anchor")
      .first();

    this.firstJobTitle = page
      .locator("#search-results-list li .job-list__title")
      .first();
  }

  async waitForResultsLoaded() {
    await this.acceptCookiesIfVisible();

    await this.resultsHeader.waitFor({
      state: "visible",
      timeout: 15000,
    });

    await this.page.waitForTimeout(1000);
  }

  async hasNoResults() {
    await this.waitForResultsLoaded();

    const text = (await this.resultsHeader.textContent()).trim();

    return text.startsWith("0 results");
  }

  async openFirstJob() {
    await this.waitForResultsLoaded();

    await this.firstJobLink.waitFor({
      state: "visible",
      timeout: 15000,
    });

    await this.firstJobLink.click({ force: true });
  }

  async getFirstJobTitle() {
    await this.waitForResultsLoaded();

    return (await this.firstJobTitle.textContent()).trim();
  }
}

module.exports = JobResultsPage;