const BasePage = require("./BasePage");

class CareersLandingPage extends BasePage {
  constructor(page) {
    super(page);

    this.exploreJobsBtn = page.getByRole("link", {
      name: /explore available jobs/i,
    });
  }

  async clickExploreJobs() {
    await this.click(this.exploreJobsBtn);
  }
}

module.exports = CareersLandingPage;
