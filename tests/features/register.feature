Feature: User Registration on Guru99 Insurance Application

  As a new user
  I want to register an account on the Guru99 Insurance application
  So that I can access the insurance services provided by the platform

  Scenario: Successful User Registration
    Given I am on the registration page of the Guru99 Insurance application
    When I fill in the registration form with valid details
      | First Name | John       |
      | Last Name  | Doe        |
      | Email      | john.doe@example.com |
      | Password   | SecurePass123! |
    And I submit the registration form
    Then I should see a confirmation message indicating successful registration
    And I should be redirected to the login page
    