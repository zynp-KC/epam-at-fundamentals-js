describe('EPAM about page', () => {
    before(async () => {
        await browser.url('/about');
        const cookieBtn = await $('#onetrust-accept-btn-handler');
        if (await cookieBtn.isExisting()) {
        await cookieBtn.click();
    }
    });

    it('should open the about page with /about in the URL', async () => {
        await expect(browser).toHaveUrl(expect.stringContaining('/about'));
    });

    it('should display the main heading (XPath selector)', async () => {
        const heading = await $('//h1');
        await expect(heading).toBeExisting();
    });
});