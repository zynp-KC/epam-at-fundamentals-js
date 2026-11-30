describe('EPAM careers page', () => {
    it('should display footer navigation links (CSS selector)', async () => {
        await browser.url('/careers');
        const cookieBtn = await $('#onetrust-accept-btn-handler');
        if (await cookieBtn.isExisting()) {
            await cookieBtn.click();
        }
        const footerLink = await $$('footer a.fat-links');
        await expect(footerLink).toBeExisting();
    });
});