const BasePage = require("./BasePage");

class JobSearchHomePage extends BasePage {
  constructor(page) {
    super(page);

    this.searchInput = page
      .getByRole("searchbox", { name: "Keyword Search" })
      .last();

    this.searchJobsBtn = page.locator("button.button--blue", {
      hasText: "Search jobs",
    });

    this.resultsBlock = page.locator("#search-results");
  }

  async fillSearchInput(title) {
    await this.page.waitForTimeout(2000);

    await this.acceptCookiesIfVisible();

    await this.searchInput.waitFor({
      state: "visible",
      timeout: 10000,
    });

    await this.searchInput.fill(title);
  }

  async clickSearchJobs(title = "Manager") {
    await this.acceptCookiesIfVisible();

    const value = await this.searchInput.inputValue();

    if (!value.trim()) {
      await this.searchInput.fill(title);
    }

    await this.searchJobsBtn.click({ force: true });
  }
}

module.exports = JobSearchHomePage;