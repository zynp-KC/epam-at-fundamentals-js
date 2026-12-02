class BasePage {
    constructor(path) {
        this.path = path;
    }

    async open() {
        await browser.url(this.path);
        await this.acceptCookies();
    }

    async acceptCookies() {
        const cookieBtn = await $('#onetrust-accept-btn-handler');
        if (await cookieBtn.isExisting()) {
            await cookieBtn.click();
        }
    }
}

module.exports = BasePage;