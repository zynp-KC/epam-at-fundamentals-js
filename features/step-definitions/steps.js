const { Given, Then } = require('@wdio/cucumber-framework');
const { homePage, aboutPage, careersPage } = require('../../po');
const pages = {
    home: homePage,
    about: aboutPage,
    careers: careersPage
};

Given('I open the home page', async () => {
    await homePage.open();
});

Then('the page title should contain {string}', async (expectedTitle) => {
    await expect(browser).toHaveTitle(expect.stringContaining(expectedTitle));
    });

Then('the header should be displayed', async () => {
    await expect(homePage.header).toBeExisting();
});

Given('I open the about page', async () => {
    await aboutPage.open();
});

Then('the current url should contain {string}', async (expectedUrl) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrl));
});

Then('the about heading should be displayed', async () => {
    await expect(aboutPage.heading).toBeExisting();
});

Given('I open the careers page', async () => {
    await careersPage.open();
});

Then('the footer should have links', async () => {
    const links = await careersPage.footerLinks;
    expect(links.length).toBeGreaterThan(0);
});

Given('I open the {string} page', async (pageName) => {
    await pages[pageName].open();
});