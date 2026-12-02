Feature: EPAM about page
    As a visitor
    I want to open the About page
    So that I can read about the company

    Scenario: About page URL is correct
        Given I open the about page
        Then the current url should contain "/about"

    Scenario: About page heading is displayed
        Given I open the about page
        Then the about heading should be displayed