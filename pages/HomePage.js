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
  try {
    await this.homePageAcceptCookiesBtn.waitFor({ state: "visible", timeout: 8000 });
    await this.homePageAcceptCookiesBtn.click();
  } catch {
    // OneTrust banner didn't appear — continue
  }
}

  async clickJobsTab() {
    await this.jobsTab.click();
  }
}

module.exports = HomePage;
