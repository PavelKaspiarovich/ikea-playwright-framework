class BasePage {
  constructor(page) {
    this.page = page;

    this.cookiePopup = page.locator("#system-ialert");
    this.acceptCookiesBtn = page.locator("#system-ialert-button");
  }

  async open(url) {
    await this.page.goto(url);
  }

  async click(locator) {
    await locator.click();
  }

  async type(locator, text) {
    await locator.fill(text);
  }

  async getText(locator) {
    return (await locator.textContent()).trim();
  }

  async acceptCookiesIfVisible() {
    const visible = await this.acceptCookiesBtn.isVisible().catch(() => false);

    if (visible) {
      await this.acceptCookiesBtn.click({ force: true });

      await this.cookiePopup
        .waitFor({
          state: "hidden",
          timeout: 5000,
        })
        .catch(() => {});
    }
  }
}

module.exports = BasePage;
