const { homePage } = require('../../po');

describe('EPAM home page', () => {
    before(async () => {
        await homePage.open();
    });

    it('should have EPAM in the title', async () => {
        await expect(browser).toHaveTitle(/EPAM/);
    });

    it('should display the page header', async () => {
        await expect(homePage.header).toBeExisting();
    });
});