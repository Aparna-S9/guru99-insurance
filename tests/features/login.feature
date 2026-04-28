Feature: guru99-insurance Login

  Scenario: Successful login with valid credentials
    Given user launches the application
    When user enters username "guru99@gmail.com" and password "admin123"
    And clicks on login button
    Then user should be navigated to dashboard

 
