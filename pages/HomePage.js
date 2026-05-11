const BasePage = require("./BasePage");

class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.jobsTab = page.getByRole("link", { name: /jobs/i });
    this.homePageAcceptCookiesBtn = page.locator("#onetrust-accept-btn-handler");
  }

  async openHomePage() {
    await this.open("/");
  }

async acceptCookies() {
  if (
    await this.homePageAcceptCookiesBtn
      .isVisible({ timeout: 5000 })
      .catch(() => false)
  ) {
    await this.homePageAcceptCookiesBtn.click();
  }
}

  async clickJobsTab() {
    await this.jobsTab.click();
  }
}

module.exports = HomePage;
