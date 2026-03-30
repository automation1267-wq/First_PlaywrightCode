Feature: Ecommerce Validation

  @Regression
  @Smoke
  Scenario: Placing the Order
    Given a login to Ecommerce Application with "shyamreddy@gmail.com" and "Test@123"
    When Add "ZARA COAT 3" to cart
    Then verify "ZARA COAT 3" is displayed in the cart
    When enter valid details and place the Order

  @Regression

  @Validation

  Scenario Outline: Placing the Order
    Given a login to Ecommerce2 Application with "<username>" and "<password>"
    Then verify Error message is displayed

    Examples:

      | username             | password |
      | shyam@gmail.com      | Test@123 |
      | shyamreddy@gmail.com | Test@123 |

