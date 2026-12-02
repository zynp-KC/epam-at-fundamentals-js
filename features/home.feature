Feature: EPAM home page
    As a visitor
    I want to open the EPAM home page
    So that I can see the site content

    Scenario: Home page title contains EPAM
        Given I open the home page
        Then the page title should contain "EPAM"

    Scenario: Home page header is displayed
        Given I open the home page
        Then the header should be displayed