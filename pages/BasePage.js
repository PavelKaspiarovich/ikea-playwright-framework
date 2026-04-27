class BasePage {
    constructor(page) {
        this.page = page;
        this.cookiePopupBtn = page.locator('#system-ialert-button');
    }

    async open(url) {
        await this.page.goto(url);
    }

    async closeCookiePopupIfVisible() {
        const visible = await this.cookiePopupBtn.isVisible().catch(() => false);

        if (visible) {
            await this.cookiePopupBtn.click({ force: true });
            await this.cookiePopupBtn.waitFor({
                state: 'hidden',
                timeout: 5000
            }).catch(() => {});
        }
    }

    async click(locator) {
        await this.closeCookiePopupIfVisible();
        await locator.click();
    }

    async type(locator, text) {
        await this.closeCookiePopupIfVisible();
        await locator.fill(text);
    }

    async getText(locator) {
        await this.closeCookiePopupIfVisible();
        return (await locator.textContent()).trim();
    }
}

module.exports = BasePage;