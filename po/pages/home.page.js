const BasePage = require('./base.page');

class HomePage extends BasePage {
    constructor() {
        super('/');
    }

    get header() {
        return $('header');
    }
}

module.exports = new HomePage;