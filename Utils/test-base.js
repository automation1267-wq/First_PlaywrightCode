const base = require('@playwright/test');


exports.customtest = base.test.extend({

    testDataForOrder : {

    email : "shyamreddy@gmail.com",
    password : "Test@123",
    productName : "ZARA COAT 3"


}

}
)
