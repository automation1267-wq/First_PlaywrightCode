Feature: Ecommerce Validation

  @Regression
  @Validation
  Scenario Outline: Placing the Order
    Given a login to Ecommerce2 Application with "<username>" and "<password>"
    Then verify Error message is displayed

    Examples:

      | username             | password |
      | shyam@gmail.com      | Test@123 |
      | shyamreddy@gmail.com | Test@123 |

