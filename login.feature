Feature: Login functionality on Demo Blaze

  Scenario: Successful login with valid credentials
    Given I am on the Demo Blaze login page
    When I enter a valid username and password
    And I click on the login button
    Then I should see the user logged in successfully
    When User select a product and click on it 
    Then Check product is displayed in cart folder
    And Click on contact link and send message
