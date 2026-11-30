describe('EPAM home page', () => {
    before(async () => {
        await browser.url('/');
        const cookieBtn = await $('#onetrust-accept-btn-handler');
        if (await cookieBtn.isExisting()) {
        await cookieBtn.click();
    }
    });

    it('should open the home page and have EPAM in the title', async () => {
        await expect(browser).toHaveTitle(/EPAM/);
    });

    it('should display the page header (CSS selector)', async () => {
        const header = await $('header');
        await expect(header).toBeExisting();
    });
}); 