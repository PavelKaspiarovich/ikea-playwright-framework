class BasePage {
  constructor(page) {
    this.page = page;

    this.cookiePopup = page.locator("#system-ialert");
    this.acceptCookiesBtn = page.locator("#system-ialert-button");
  }

  async open(url) {
    await this.page.goto(url);
  }

  
  async acceptCookiesIfVisible() {
    try {
      await this.acceptCookiesBtn.waitFor({ state: "visible", timeout: 10000 });
      await this.acceptCookiesBtn.click();
      await this.cookiePopup.waitFor({ state: "hidden", timeout: 10000 });
    } catch {
      // Banner didn't appear — that's fine, continue
    }
  }
}

module.exports = BasePage;
