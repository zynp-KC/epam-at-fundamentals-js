const { careersPage } = require('../../po');

describe('EPAM careers page', () => {
    it('should display footer navigation links', async () => {
        await careersPage.open();
        const links = await careersPage.footerLinks;
        expect(links.length).toBeGreaterThan(0);
    });
});