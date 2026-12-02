const BasePage = require('./base.page');

class AboutPage extends BasePage {
    constructor() {
        super('/about');
    }

    get heading() {
        return $('h1');
    }
}

module.exports = new AboutPage;