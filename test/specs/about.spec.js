const { aboutPage } = require('../../po');

describe('EPAM about page', () => {
    before(async () => {
        await aboutPage.open();
    });

    it('should have /about in the URL', async () => {
        await expect(browser).toHaveUrl(expect.stringContaining('/about'));
    });

    it('should display the main heading', async () => {
        await expect(aboutPage.heading).toBeExisting();
    });
});