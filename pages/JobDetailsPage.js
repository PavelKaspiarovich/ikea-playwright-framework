const BasePage = require("./BasePage");

class JobDetailsPage extends BasePage {
  constructor(page) {
    super(page);

    this.jobTitle = page.getByRole("heading", { level: 1 });

    this.saveBtn = page.locator("button.js-save-job-btn").first();
  }

  async waitForDetailsLoaded() {
    await this.acceptCookiesIfVisible();

    await this.jobTitle.waitFor({
      state: "visible",
      timeout: 15000,
    });
  }

  async getJobTitle() {
    await this.waitForDetailsLoaded();

    return (await this.jobTitle.textContent()).trim();
  }

  async clickSave() {
    await this.waitForDetailsLoaded();

    await this.saveBtn.waitFor({
      state: "visible",
      timeout: 15000,
    });

    await this.saveBtn.scrollIntoViewIfNeeded();

    await this.saveBtn.click({ force: true });

    await this.page.waitForTimeout(1500);
  }
}

module.exports = JobDetailsPage;