const BasePage = require('./base.page');

class CareersPage extends BasePage {
    constructor() {
        super('/careers');
    }

    get footerLinks() {
        return $$('footer a.fat-links');
    }
}

module.exports = new CareersPage;