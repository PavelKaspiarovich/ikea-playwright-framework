class SavedJobsComponent {
  constructor(page) {
    this.savedJobsBtn = page.locator(
      "button.saved-jobs-dropdown__button",
    );

    this.savedJobTitle = page.locator(
      ".saved-jobs-dropdown__jobtitle",
    );
  }

  async getSavedJobsText() {
    await this.savedJobsBtn.waitFor({
      state: "visible",
      timeout: 10000,
    });

    return (await this.savedJobsBtn.textContent()).trim();
  }

  async openSavedJobs() {
    await this.savedJobsBtn.click({ force: true });
  }

  async getSavedJobTitle() {
    await this.savedJobTitle.waitFor({
      state: "visible",
      timeout: 10000,
    });

    return (await this.savedJobTitle.textContent()).trim();
  }
}

module.exports = SavedJobsComponent;