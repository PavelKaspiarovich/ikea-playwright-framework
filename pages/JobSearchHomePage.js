const BasePage = require("./BasePage");

class JobSearchHomePage extends BasePage {
  constructor(page) {
    super(page);

    this.searchInput = page
      .getByRole("searchbox", { name: "Keyword Search" })
      .last();

    this.searchJobsBtn = page.locator('button.button--blue[data-last-action="search-submit"]');

    this.resultsBlock = page.locator("#search-results");
  }

  async fillSearchInput(title) {
    await this.searchInput.waitFor({
      state: "visible",
      timeout: 10000,
    });

    await this.searchInput.click();
    await this.searchInput.clear();
    await this.searchInput.pressSequentially(title, { delay: 50 }); // ← replaces type()
  }

  async clickSearchJobs(title = "Manager") {
    const value = await this.searchInput.inputValue();

    if (!value.trim()) {
      await this.searchInput.click();
      await this.searchInput.clear();
      await this.searchInput.pressSequentially(title, { delay: 50 }); // ← same fix in fallback
    }

    await this.searchJobsBtn.waitFor({ state: "visible", timeout: 10000 });
    await this.searchJobsBtn.click();
  }
}

module.exports = JobSearchHomePage;