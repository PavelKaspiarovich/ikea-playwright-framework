const BasePage = require("./BasePage");

class JobSubscriptionPage extends BasePage {
  constructor(page) {
    super(page);

    this.emailInput = page.locator('input[name="EmailAddress"]');

    this.categorySelect = page.locator('select[name="Category"]');

    this.locationInput = page.locator('input[name="Location"]');

    this.addBtn = page.locator("button.keyword-add");

    this.signUpBtn = page.locator('button[type="submit"]');

    this.successMessage = page.locator("p.form-message");
  }

  async subscribeForJob(email, category, location) {
    await this.emailInput.scrollIntoViewIfNeeded();

    await this.page.waitForTimeout(2000);

    await this.acceptCookiesIfVisible();

    await this.emailInput.fill(email);

    await this.categorySelect.selectOption({ label: category });

    await this.locationInput.fill(location);

    await this.addBtn.click();

    await this.signUpBtn.click();
  }

  async getSuccessMessage() {
    await this.successMessage.waitFor({
      state: "visible",
      timeout: 10000,
    });

    return (await this.successMessage.textContent()).trim();
  }
}

module.exports = JobSubscriptionPage;