Feature: EPAM page titles
    As a visitor
    I want every main page to load correctly
    So that I can trust the navigation

    Scenario Outline: Each main page title contains EPAM
        Given I open the <page> page
        Then the page title should contain "EPAM"

        Examples:
            | page    |
            | home    |
            | about   |
            | careers |