Feature: Login functionality on Demo Blaze

  Scenario: Successful login with valid credentials
    Given I am on the Demo Blaze login page
    When I enter a valid username and password
    And I click on the login button
    Then I should see the user logged in successfully
    
